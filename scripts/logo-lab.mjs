// Renders logo candidates large and tiny on paper and on maroon, to judge them before using one.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const font = `data:font/woff2;base64,${readFileSync('node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2').toString('base64')}`;
const cands = {
  W3: `<svg viewBox="0 0 48 48"><rect x="2" y="9" width="36" height="37" rx="8" fill="#FFB81C"/><path fill="#FFFDF9" d="M15.5 13.5H38V36H15.5A3.5 3.5 0 0 1 12 32.5V17A3.5 3.5 0 0 1 15.5 13.5Z"/><path fill="#4A0D2B" d="M15 3H35A8 8 0 0 1 43 11V18H38V13.5H15.5A3.5 3.5 0 0 0 12 17V32.5A3.5 3.5 0 0 0 15.5 36H38V33H24V25H43V35A8 8 0 0 1 35 43H15A8 8 0 0 1 7 35V11A8 8 0 0 1 15 3Z"/><g fill="#FFFDF9"><circle cx="14" cy="8.3" r="1.55"/><circle cx="19" cy="8.3" r="1.55"/><circle cx="24" cy="8.3" r="1.55"/><path transform="translate(26.8 26.2) scale(.64)" d="M0 0V9L2.4 6.9L4 10.4L5.8 9.6L4.2 6.2H7.4Z"/></g></svg>`,
};
const word = (bg, fg) => `<span style="display:inline-flex;align-items:center;gap:.28em;font:800 44px A;letter-spacing:-.045em;color:${fg}">Groww-<span style="background:#FFB81C;color:#4A0D2B;padding:0 .14em;border-radius:.2em;transform:rotate(-3deg);display:inline-block">It</span></span>`;
const rows = Object.entries(cands).map(([k, svg]) => `<div class=row><b>${k}</b><div style="width:120px">${svg}</div><div style="width:32px">${svg}</div><div style="width:16px">${svg}</div><div style="display:flex;gap:14px;align-items:center"><div style="width:52px">${svg}</div>${word()}</div><div class=dark><div style="width:52px">${svg}</div>${word('#4A0D2B', '#fff')}</div></div>`).join('');
const html = `<!doctype html><style>@font-face{font-family:A;src:url(${font}) format('woff2');font-weight:100 800}body{margin:0;padding:24px;background:#FFFDF9;font-family:A}.row{display:flex;align-items:center;gap:28px;margin-bottom:22px}.row b{font:700 24px A;color:#4A0D2B;width:20px}.dark{display:flex;gap:14px;align-items:center;background:#4A0D2B;padding:12px 18px;border-radius:14px}svg{display:block;width:100%;height:auto}</style>${rows}`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 520 } });
await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: '.shots/logo-lab.png' }); await b.close(); console.log('ok');
