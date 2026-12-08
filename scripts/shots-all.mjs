import { chromium } from '@playwright/test';
const pages = { about: '/about/', contact: '/contact/', audit: '/free-audit/', clinics: '/industries/clinics/', pricing: '/pricing/', web: '/services/website-design/', seo: '/services/local-seo/', ads: '/services/google-ads/', work: '/work/soundrich-hearing/' };
const w = +(process.argv[2] ?? 1440); const only = process.argv[3];
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: w, height: 900 } });
for (const [k, u] of Object.entries(pages)) { if (only && only !== k) continue;
  await p.goto('http://localhost:4321' + u); await p.addStyleTag({ content: '*{content-visibility:visible!important;animation:none!important}' }); await p.waitForTimeout(300);
  await p.screenshot({ path: `.shots/p-${k}-${w}.png`, fullPage: true }); }
await b.close();
