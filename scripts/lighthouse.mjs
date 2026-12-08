// Lighthouse on every indexable page, mobile and desktop. Usage: node scripts/lighthouse.mjs [runs=1]
// Needs `npm run build && npm run preview`. Uses the Chromium that Playwright installed. Reports the median of N runs.
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
const runs = +(process.argv[2] ?? 1);
const base = process.env.BASE ?? 'http://localhost:4321';
const paths = [...readFileSync('dist/sitemap-0.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const only = process.env.ONLY?.split(',');
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
let below = 0;
for (const path of paths.filter((p) => !only || only.includes(p))) for (const mode of ['mobile', 'desktop']) {
  const res = [];
  for (let i = 0; i < runs; i++) {
    const cfg = mode === 'desktop' ? { extends: 'lighthouse:default', settings: { formFactor: 'desktop', screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 } } } : undefined;
    const r = await lighthouse(base + path, { port: chrome.port, output: 'json', logLevel: 'error' }, cfg);
    const c = r.lhr.categories, a = r.lhr.audits;
    res.push({ p: c.performance.score * 100, a: c.accessibility.score * 100, b: c['best-practices'].score * 100, s: c.seo.score * 100, lcp: a['largest-contentful-paint'].numericValue, cls: a['cumulative-layout-shift'].numericValue ?? 0, tbt: a['total-blocking-time'].numericValue, kb: a['total-byte-weight'].numericValue / 1024,
      fails: Object.values(r.lhr.audits).filter((x) => x.score !== null && x.score < 1 && x.scoreDisplayMode === 'binary' && /^(?!.*)/.test('')).map((x) => x.id) });
    if (i === 0) res.at(-1).failing = Object.values(r.lhr.audits).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'manual' && x.scoreDisplayMode !== 'notApplicable').map((x) => `${x.id}(${x.score})`);
  }
  const m = (k) => med(res.map((x) => x[k]));
  const row = { p: m('p'), a: m('a'), b: m('b'), s: m('s') };
  const ok = row.p >= 100 && row.a === 100 && row.b === 100 && row.s === 100;
  if (!ok) below++;
  console.log(`${ok ? 'OK ' : 'LOW'} ${mode.padEnd(7)} ${path.padEnd(28)} P${row.p} A${row.a} BP${row.b} SEO${row.s}  LCP ${(m('lcp') / 1000).toFixed(2)}s CLS ${m('cls').toFixed(3)} TBT ${Math.round(m('tbt'))}ms ${Math.round(m('kb'))}KB${res[0].failing?.length ? '  ! ' + res[0].failing.join(', ') : ''}`);
}
console.log(below ? `\n${below} page/mode runs below 100 somewhere` : '\nall 100');
await chrome.kill();
