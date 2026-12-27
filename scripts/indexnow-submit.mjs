import fs from 'node:fs';
import path from 'node:path';

/**
 * IndexNow URL Submission Script (Bing / Yandex / IndexNow compatible)
 * Only submits real, built URLs from dist/sitemap-0.xml.
 * Note: HTTP 200/202 from IndexNow means submission accepted, NOT guaranteed indexing.
 * Usage:
 *   node scripts/indexnow-submit.mjs          (dry-run by default)
 *   node scripts/indexnow-submit.mjs --live   (actually POST to api.indexnow.org)
 */

const HOST = '2027jichangtuijian.live';
const KEY = '2027jichangtuijian-indexnow-key-v1';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('dist/sitemap-0.xml');

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('dist/sitemap-0.xml not found. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => u.startsWith(`https://${HOST}/`));

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urls,
};

const isLive = process.argv.includes('--live');

if (!isLive) {
  console.log(`[DRY RUN] Prepared ${urls.length} verified URLs for IndexNow submission.`);
  console.log('Sample URLs:', urls.slice(0, 5));
  console.log('Run with --live after deploying to Cloudflare Pages to submit to Bing/IndexNow.');
  process.exit(0);
}

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response status: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log(`Submitted ${urls.length} URLs. Remember: submission acceptance does not equal guaranteed indexing.`);
