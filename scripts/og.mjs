// Generates 1200x630 social images from each built page's title, in our own design (no stock art).
// Usage: npm run build && node scripts/og.mjs   (writes public/og/*.png; commit them)
import { chromium } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const font = `data:font/woff2;base64,${readFileSync('node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2').toString('base64')}`;
const dev = (w) => `data:font/woff2;base64,${readFileSync(`node_modules/@fontsource/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-${w}-normal.woff2`).toString('base64')}`;
const MARK = readFileSync('public/logo/mark.svg', 'utf8');
const pages = [];
const walk = (dir, rel = '') => { for (const n of readdirSync(dir)) { const p = join(dir, n); if (statSync(p).isDirectory()) { if (n !== '_astro' && n !== 'usd' && n !== 'preview-home') walk(p, `${rel}/${n}`); } else if (n === 'index.html') pages.push({ slug: rel.slice(1).replace(/\//g, '-') || 'home', file: p, rel }); } };
walk('dist');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = (kicker, title) => `<!doctype html><meta charset=utf-8><style>
@font-face{font-family:A;src:url(${font}) format('woff2');font-weight:100 800}@font-face{font-family:N;src:url(${dev(700)}) format('woff2');font-weight:700}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#FFFDF9;font-family:A,N,Arial;color:#4A0D2B;position:relative;overflow:hidden}
.c{position:absolute;right:-120px;top:-60px;width:620px;height:620px;border-radius:50%;background:#FFB81C}
.p{position:absolute;right:120px;top:120px;width:250px;height:470px;background:#27101D;border-radius:44px;padding:10px;transform:rotate(6deg)}
.s{width:100%;height:100%;background:#FFFDF9;border-radius:36px;padding:26px 20px}.b{height:16px;border-radius:8px;background:#4A0D2B;margin-bottom:14px}.b.m{background:#8B6878;width:60%}.b.k{background:#F6E9D9;height:70px;border-radius:14px}.b.n{height:42px;border-radius:21px;margin-top:20px}
.t{position:absolute;left:72px;top:72px;width:660px}.brand{display:flex;align-items:center;gap:14px;font-weight:800;font-size:44px;letter-spacing:-.035em}.mark{width:58px;height:58px}.mark svg{display:block;width:100%}.it{margin-left:.04em;padding:0 .14em;background:#FFB81C;border-radius:.2em;transform:rotate(-3deg);display:inline-block}
.k2{margin-top:92px;font-size:26px;font-weight:700;display:flex;gap:14px;align-items:center}.k2:before{content:'';width:40px;height:4px;background:#FFB81C}
h1{margin-top:18px;font-size:${title.length > 75 ? 52 : title.length > 50 ? 62 : 78}px;line-height:${/[ऀ-ॿ]/.test(title) ? 1.22 : .98};letter-spacing:${/[ऀ-ॿ]/.test(title) ? 0 : '-.05em'};font-weight:800}
</style><body><div class=c></div><div class=p><div class=s><div class=b></div><div class="b k"></div><div class="b m"></div><div class=b></div><div class="b n"></div><div class="b n" style="background:#FFB81C"></div></div></div>
<div class=t><div class=brand><span class=mark>${MARK}</span><span>Groww-<span class=it>It</span></span></div><div class=k2>${esc(kicker)}</div><h1>${esc(title)}</h1></div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const { slug, file, rel } of pages) {
  const doc = readFileSync(file, 'utf8');
  const h1 = (doc.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').replace(/<[^>]+>/g, '').replace(/&#39;|&#x27;/g, '’').replace(/&amp;/g, '&').trim();
  const hindi = rel.startsWith('/hi');
  const title = rel === '' ? 'We build websites that turn searches into calls.' : h1;
  const kick = { '': 'Websites and local search, India and abroad', services: 'Service', industries: 'For clinics', work: 'Case study', pricing: 'Pricing', about: 'About us', contact: 'Contact', 'free-audit': 'Free website audit' }[rel.split('/')[1] ?? ''] ?? 'Groww-It';
  const kick2 = hindi ? ({ '/hi': 'भारत और विदेश के लिए वेबसाइट और लोकल सर्च', services: 'सेवा', pricing: 'कीमतें', 'free-audit': 'मुफ़्त वेबसाइट ऑडिट' }[rel === '/hi' ? '/hi' : rel.split('/').pop() === '' ? '' : (rel.split('/')[2] === 'services' ? 'services' : rel.split('/')[2])] ?? kick) : kick;
  await page.setContent(html(kick2, title));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${slug}.png` });
  console.log('og', slug, '-', title.slice(0, 60));
}
await browser.close();
