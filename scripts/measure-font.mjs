import { chromium } from '@playwright/test';
const b = await chromium.launch(); const p = await b.newPage();
await p.goto('http://localhost:4321/', { waitUntil: 'networkidle' });
const r = await p.evaluate(async () => {
  await document.fonts.ready;
  const sample = (font, weight, text) => { const s = document.createElement('span'); s.style.cssText = `position:absolute;white-space:nowrap;font:${weight} 100px ${font}`; s.textContent = text; document.body.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w; };
  const body = 'For clinics and local businesses that want more people to find them, trust them and get in touch. How much does a website cost?';
  const head = 'We build websites that turn searches into calls.';
  const out = {};
  for (const [k, t, w] of [['body400', body, 400], ['head800', head, 800], ['body700', body, 700]]) out[k] = { anek: sample("'Anek Latin Variable'", w, t), arial: sample('Arial', w, t) };
  return out;
});
for (const [k, v] of Object.entries(r)) console.log(k, 'anek', v.anek.toFixed(0), 'arial', v.arial.toFixed(0), 'size-adjust', (v.anek / v.arial * 100).toFixed(1) + '%');
await b.close();
