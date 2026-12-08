// Flags content hugging the left/right screen edge on phones. Needs `npm run preview`.
import { chromium } from '@playwright/test';
const base = process.env.BASE ?? 'http://localhost:4321';
const browser = await chromium.launch();
for (const w of [320, 360, 390, 430]) {
  const page = await browser.newPage({ viewport: { width: w, height: 800 } });
  await page.goto(base, { waitUntil: 'networkidle' });
  const bad = await page.evaluate((w) => {
    const out = [];
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('.hp,.sr-only,.skip,.sticky-bar,.gallery,[hidden]')) continue;
      const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const visual = el.matches('img,svg,button,input,textarea,a.btn,.phone,.browser,.report,.case,.auditbox,summary');
      if (!hasText && !visual) continue;
      if (r.left < 16 || w - r.right < 16) out.push(`${el.tagName}.${(el.className.baseVal ?? el.className)} L${Math.round(r.left)} R${Math.round(w - r.right)} "${el.textContent.trim().slice(0, 24)}"`);
    }
    return out;
  }, w);
  console.log(`\n== ${w}px ==`, bad.length ? bad : 'none');
  await page.close();
}
await browser.close();
