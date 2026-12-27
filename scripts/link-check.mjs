import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      walkHtml(full, results);
    } else if (entry.name.endsWith('.html')) {
      results.push(full);
    }
  }
  return results;
}

const files = walkHtml(DIST_DIR);
const brokenInternal = [];
const affUrls = new Set();

for (const file of files) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith('http')) {
      if (href.includes('aff.')) affUrls.add(href);
    } else if (href.startsWith('/') && !href.startsWith('//') && !href.includes('?') && !href.includes('${')) {
      const clean = href.split('#')[0];
      if (
        clean === '/' ||
        clean.endsWith('.xml') ||
        clean.endsWith('.svg') ||
        clean.endsWith('.css') ||
        clean.endsWith('.js')
      ) {
        continue;
      }
      const target = path.join(
        DIST_DIR,
        clean.replace(/^\//, ''),
        clean.endsWith('.html') ? '' : 'index.html'
      );
      if (!fs.existsSync(target)) {
        brokenInternal.push(`${rel} -> ${href}`);
      }
    }
  }
}

console.log(`Audited ${files.length} HTML files.`);
console.log(`Broken internal links: ${brokenInternal.length}`);
if (brokenInternal.length > 0) {
  console.error(brokenInternal.slice(0, 20));
  process.exit(1);
}

console.log(`Checking ${affUrls.size} external affiliate URLs...`);
const checks = await Promise.all(
  [...affUrls].sort().map(async (url) => {
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 7000);
      const res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: ctrl.signal,
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      clearTimeout(t);
      return { url, status: res.status, ok: res.status >= 200 && res.status < 400 };
    } catch (err) {
      return { url, status: 'ERR', ok: false, error: err.name || String(err) };
    }
  })
);

for (const c of checks) {
  console.log(`  [${c.ok ? 'OK' : 'WARN'}] ${c.status} ${c.url}${c.error ? ` (${c.error})` : ''}`);
}
