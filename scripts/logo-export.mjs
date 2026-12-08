// Exports logo files for profiles and documents into public/logo/: mark (svg, png) and full lockups (png, transparent).
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const font = `data:font/woff2;base64,${readFileSync('node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2').toString('base64')}`;
const mark = readFileSync('public/logo/mark.svg', 'utf8');
const lightMark = mark.replace(/#4A0D2B/g, '@@').replace(/#FFFDF9/g, '#4A0D2B').replace(/@@/g, '#FFFDF9');
const lockup = (fg, tag = '', m = mark) => `<style>@font-face{font-family:A;src:url(${font}) format('woff2');font-weight:100 800}body{margin:0;background:transparent}.l{display:inline-flex;align-items:center;gap:22px;padding:40px 48px;font:800 120px A;letter-spacing:-.03em;color:${fg}}.m{width:150px}.m svg{display:block;width:100%}.w{display:flex;flex-direction:column;gap:14px}.tag{font:700 38px A;color:${fg};display:flex;gap:14px}.tag b{padding:2px 20px 6px;border:4px solid ${fg};border-radius:14px;line-height:1.2}.tag b:last-child{background:#FFB81C;border-color:#FFB81C;color:#4A0D2B}.it{margin-left:.04em;padding:0 .14em;background:#FFB81C;color:#4A0D2B;border-radius:.2em;transform:rotate(-3deg);display:inline-block}</style><div class=l id=l><span class=m>${m}</span><span class=w><span>Groww-<span class=it>It</span></span>${tag ? `<span class=tag><b>Websites</b><b>Local Search</b><b>Business Growth</b></span>` : ''}</span></div>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1400, height: 400 }, deviceScaleFactor: 2 });
await p.setContent(`<body style="margin:0;background:transparent"><div style="width:512px">${mark}</div>`);
await p.screenshot({ path: 'public/logo/mark-512.png', clip: { x: 0, y: 0, width: 512, height: 512 }, omitBackground: true });
for (const [name, fg, tag] of [['lockup', '#4A0D2B'], ['lockup-light', '#FFFFFF', 1], ['lockup-tagline', '#4A0D2B', 1]]) {
  await p.setContent(lockup(fg, tag, fg === '#FFFFFF' ? lightMark : mark)); await p.evaluate(() => document.fonts.ready);
  await p.locator('#l').screenshot({ path: `public/logo/${name}.png`, omitBackground: true });
}
await b.close(); console.log('logo files written');
