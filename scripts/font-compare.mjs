// Renders the hero with the production font and a candidate font for the Gate 2 comparison.
// Usage: ALT_FONT=path/to/alt.woff2 node scripts/font-compare.mjs   (needs `npm run preview`)
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'node:fs';

const base = process.env.BASE ?? 'http://localhost:4321';
const altFile = process.env.ALT_FONT;
const altName = process.env.ALT_NAME ?? 'Archivo';
const out = '.shots';
mkdirSync(out, { recursive: true });

const browser = await chromium.launch();
const shoot = async (w, h, alt) => {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  if (alt) {
    await page.route('**/alt-font.woff2', (r) => r.fulfill({ body: readFileSync(altFile), contentType: 'font/woff2' }));
    await page.addInitScript(() => {});
  }
  await page.goto(base, { waitUntil: 'networkidle' });
  if (alt) {
    await page.addStyleTag({ content: `@font-face{font-family:'Alt';src:url(/alt-font.woff2) format('woff2');font-weight:100 900;font-stretch:62% 125%}:root{--font:'Alt',Arial,sans-serif}` });
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  const buf = await page.screenshot();
  await ctx.close();
  return buf;
};

for (const [w, h] of [[390, 844], [1440, 900]]) {
  const a = await shoot(w, h, false);
  const b = await shoot(w, h, true);
  const gap = 24;
  await sharp({ create: { width: w * 2 + gap, height: h, channels: 3, background: '#cccccc' } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: w + gap, top: 0 }])
    .png().toFile(`${out}/font-compare-${w}.png`);
  console.log(`wrote ${out}/font-compare-${w}.png  (left: Anek Latin, right: ${altName})`);
}
await browser.close();
