// Screenshots the built site at the five review widths. Run `npm run preview` first (default port 4321).
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const base = process.env.BASE ?? 'http://localhost:4321';
const pages = (process.env.PAGES ?? '/').split(',');
const out = process.env.OUT ?? '.shots';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
for (const w of [360, 390, 768, 1024, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 });
  for (const path of pages) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const name = path.replace(/\//g, '_') || '_';
    await page.screenshot({ path: `${out}/${name}-${w}-top.png` });
    await page.screenshot({ path: `${out}/${name}-${w}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(w, path, 'overflow:', overflow, 'errors:', errors.length ? errors : 'none');
    await page.close();
  }
  await ctx.close();
}
await browser.close();
