// After a deploy: tell Bing and other IndexNow engines which pages to recrawl (every page in the built sitemap).
// The key is public by design: public/<key>.txt proves the site is ours. Google does not use IndexNow.
import { readFileSync, readdirSync } from 'node:fs';

const key = readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
const urlList = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const { origin, host } = new URL(urlList[0]);

const live = await fetch(`${origin}/${key}.txt`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error('Key file is not on the live site yet: deploy first.');
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `${origin}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} pages`);
process.exit(res.ok ? 0 : 1);
