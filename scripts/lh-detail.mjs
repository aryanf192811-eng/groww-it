import lighthouse from 'lighthouse'; import { launch } from 'chrome-launcher'; import { chromium } from '@playwright/test';
const url = process.argv[2]; const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
const r = await lighthouse(url, { port: chrome.port, output: 'json', logLevel: 'error' });
const a = r.lhr.audits;
for (const id of (process.argv[3] ?? 'layout-shifts').split(',')) { console.log('\n##', id, a[id]?.score, a[id]?.displayValue ?? ''); console.log(JSON.stringify(a[id]?.details?.items ?? a[id]?.details, null, 1)?.slice(0, 1400)); }
await chrome.kill();
