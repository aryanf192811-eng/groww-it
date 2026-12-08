// Measures contrast, tap targets and small text on the built homepage. Needs `npm run preview`.
import { chromium } from '@playwright/test';

const base = process.env.BASE ?? 'http://localhost:4321';
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

const browser = await chromium.launch();
for (const w of [360, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  await page.goto(base, { waitUntil: 'networkidle' });
  const res = await page.evaluate(() => {
    const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.01) { if (c.length) return c.slice(0, 3); } } return [255, 253, 249]; };
    const out = { text: [], small: [], taps: [] };
    const seen = new Set();
    for (const el of document.querySelectorAll('body *')) {
      if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      const fg = parse(cs.color).slice(0, 3), bg = bgOf(el), px = parseFloat(cs.fontSize);
      const key = `${fg}|${bg}|${px}|${el.tagName}`; if (seen.has(key)) continue; seen.add(key);
      out.text.push({ t: el.textContent.trim().slice(0, 28), fg, bg, px, w: cs.fontWeight });
      if (px < 14) out.small.push(`${el.tagName}.${el.className} ${px}px "${el.textContent.trim().slice(0, 24)}"`);
    }
    for (const el of document.querySelectorAll('a,button,input,textarea,summary')) {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('.hp, .sr-only') || el.classList.contains('skip')) continue;
      if (r.height < 44 || r.width < 44) out.taps.push(`${el.tagName}.${el.className} ${Math.round(r.width)}x${Math.round(r.height)} "${el.textContent.trim().slice(0, 22)}"`);
    }
    return out;
  });
  const fails = res.text.map((x) => ({ ...x, cr: ratio(x.fg, x.bg) })).filter((x) => x.cr < (x.px >= 24 || (x.px >= 18.66 && +x.w >= 700) ? 3 : 4.5));
  console.log(`\n== ${w}px ==`);
  console.log('contrast failures:', fails.length ? fails.map((f) => `${f.cr.toFixed(2)} ${f.px}px "${f.t}" fg=${f.fg} bg=${f.bg}`) : 'none');
  console.log('text under 14px:', res.small.length ? res.small : 'none');
  console.log('targets under 44px:', res.taps.length ? res.taps : 'none');
  await page.close();
}
// decorative colour checks from the tokens
const P = { paper: [255, 253, 249], sand: [246, 233, 217] };
console.log('\nfield-line #8B6878 vs paper', ratio([139, 104, 120], P.paper).toFixed(2), 'vs sand', ratio([139, 104, 120], P.sand).toFixed(2), '(need 3.0)');
console.log('muted #654052 vs paper', ratio([101, 64, 82], P.paper).toFixed(2), 'vs sand', ratio([101, 64, 82], P.sand).toFixed(2), '(need 4.5)');
await browser.close();
