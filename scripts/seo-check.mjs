import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://2027jichangtuijian.live';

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

if (!fs.existsSync(DIST_DIR)) {
  console.error('ERROR: dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walkHtml(DIST_DIR);
const titles = new Map();
const descriptions = new Map();
const errors = [];
const warnings = [];

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf-8');

  // 1. Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    errors.push(`[Missing Title] ${rel}`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`[Duplicate Title] "${t}" in ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }

  // 2. Meta Description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch) {
    errors.push(`[Missing Description] ${rel}`);
  } else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) warnings.push(`[Duplicate Description] ${rel} and ${descriptions.get(d)}`);
    descriptions.set(d, rel);
  }

  // 3. Single H1
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[H1 Count = ${h1Matches.length}] ${rel}`);
  }

  // 4. Canonical
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch) {
    errors.push(`[Missing Canonical] ${rel}`);
  } else if (!canonMatch[1].startsWith(SITE_ORIGIN)) {
    errors.push(`[Invalid Canonical Origin] ${canonMatch[1]} in ${rel}`);
  }

  // 5. JSON-LD
  if (!html.includes('application/ld+json')) {
    errors.push(`[Missing JSON-LD] ${rel}`);
  }

  // 6. No localhost links in href/src/content attributes
  if (/(href|src|content)=["'][^"']*(http:\/\/localhost|127\.0\.0\.1)/i.test(html)) {
    errors.push(`[Localhost URL Leakage] ${rel}`);
  }
}

// Check required artifacts
const requiredArtifacts = [
  'robots.txt',
  'sitemap-index.xml',
  'rss.xml',
  '404.html',
  'pagefind/pagefind.js',
  'pagefind/pagefind-ui.js',
];

for (const art of requiredArtifacts) {
  if (!fs.existsSync(path.join(DIST_DIR, art))) {
    errors.push(`[Missing Build Artifact] dist/${art}`);
  }
}

console.log(`=== SEO & Build Verification Summary ===`);
console.log(`Total HTML pages audited: ${htmlFiles.length}`);
console.log(`Unique Titles: ${titles.size}`);
console.log(`Warnings: ${warnings.length}`);
console.log(`Errors: ${errors.length}`);

if (warnings.length > 0) {
  console.log('\nWarnings:');
  warnings.forEach((w) => console.log('  -', w));
}

if (errors.length > 0) {
  console.error('\nErrors:');
  errors.forEach((e) => console.error('  -', e));
  process.exit(1);
}

console.log('\nALL SEO & ARTIFACT CHECKS PASSED.');
