// Usage: node scripts/snap.mjs services/website-design/ 390   -> .shots/p_<slug>_<w>.png (full page)
import { chromium } from '@playwright/test';
const [raw = '', w = '390'] = process.argv.slice(2);
const path = '/' + raw.split('/').filter(Boolean).join('/') + (raw ? '/' : '');
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: 900 } });
await p.goto((process.env.BASE ?? 'http://localhost:4321') + path, { waitUntil: 'networkidle' });
await p.screenshot({ path: `.shots/p_${raw.split('/').filter(Boolean).join('-') || 'home'}_${w}.png`, fullPage: true });
console.log(path, w, await p.evaluate(() => document.documentElement.scrollHeight));
await b.close();
