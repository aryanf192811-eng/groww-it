// Layout, contrast, text-size, tap-target and console audit on every page. Needs `npm run preview` (port 4321).
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const base = process.env.BASE ?? 'http://localhost:4321';
const paths = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]).concat(['/thank-you/', '/does-not-exist/', '/lp/clinic-website/', '/lp/google-business-profile/', '/lp/google-ads-for-local-business/', '/hi/lp/clinic-website/']);
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const browser = await chromium.launch();
let problems = 0;
for (const path of paths) for (const w of [360, 390, 1440]) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 } });
  const errors = []; page.on('console', (m) => m.type() === 'error' && errors.push(m.text())); page.on('pageerror', (e) => errors.push(String(e)));
  const resp = await page.goto(base + path, { waitUntil: 'networkidle' });
  const res = await page.evaluate((w) => {
    const parse = (c) => (c.match(/[\d.]+/g) || []).map(Number);
    const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c.length < 4 || c[3] > 0.01) { if (c.length) return c.slice(0, 3); } } return [255, 253, 249]; };
    const out = { text: [], small: [], taps: [], edge: [], scroll: document.documentElement.scrollWidth > w + 1 };
    const seen = new Set();
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      if (el.closest('.hp, .sr-only, .skip, svg')) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (hasText) {
        const fg = parse(cs.color).slice(0, 3), bg = bgOf(el), px = parseFloat(cs.fontSize);
        const key = `${fg}|${bg}|${px}|${el.tagName}`;
        if (!seen.has(key)) { seen.add(key); out.text.push({ t: el.textContent.trim().slice(0, 28), fg, bg, px, w: cs.fontWeight }); if (px < 14) out.small.push(`${el.tagName}.${el.className} ${px}px`); }
      }
      if (w < 800 && !el.closest('.gallery, .rail, .legal-toc') && (hasText || el.matches('img,button,input,textarea,.phone')) && (r.left < 16 || w - r.right < 16)) out.edge.push(`${el.tagName}.${el.className} L${Math.round(r.left)} R${Math.round(w - r.right)}`);
      if (el.matches('a,button,input,textarea,summary') && !el.classList.contains('skip') && (r.height < 44 || r.width < 44)) out.taps.push(`${el.tagName}.${el.className} ${Math.round(r.width)}x${Math.round(r.height)} "${el.textContent.trim().slice(0, 20)}"`);
    }
    return out;
  }, w);
  const fails = res.text.map((x) => ({ ...x, cr: ratio(x.fg, x.bg) })).filter((x) => x.cr < (x.px >= 24 || (x.px >= 18.66 && +x.w >= 700) ? 3 : 4.5));
  const issues = [];
  if (res.scroll) issues.push('HORIZONTAL SCROLL');
  if (errors.length && path !== '/does-not-exist/') issues.push('console: ' + errors.join(' | '));
  if (fails.length) issues.push('contrast: ' + fails.map((f) => `${f.cr.toFixed(2)} ${f.px}px "${f.t}"`).join('; '));
  if (res.small.length) issues.push('small text: ' + res.small.join('; '));
  if (res.taps.length) issues.push('targets<44: ' + [...new Set(res.taps)].join('; '));
  if (res.edge.length) issues.push('edge: ' + [...new Set(res.edge)].slice(0, 6).join('; '));
  if (path !== '/does-not-exist/' && resp.status() !== 200) issues.push('status ' + resp.status());
  if (issues.length) { problems++; console.log(`\n${path} @${w}\n  - ` + issues.join('\n  - ')); }
  await page.close();
}
console.log(problems ? `\n${problems} page/width combinations with issues` : `\nall ${paths.length} pages clean at 360/390/1440`);
await browser.close();
