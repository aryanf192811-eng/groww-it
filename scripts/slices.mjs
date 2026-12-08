import { chromium } from '@playwright/test';
const w = +(process.env.W ?? 390), base = process.env.BASE ?? 'http://localhost:4321';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1 });
await p.goto(base, { waitUntil: 'networkidle' });
const h = await p.evaluate(() => document.documentElement.scrollHeight);
for (let i = 0, y = 0; y < h; i++, y += 844) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(150); await p.screenshot({ path: `.shots/s${w}-${i}.png` }); }
console.log(Math.ceil(h / 844), 'slices');
await b.close();
