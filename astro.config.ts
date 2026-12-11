import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/config/site';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' }, // external CSS keeps the CSP strict (no inline styles)
  integrations: [sitemap({ filter: (url) => !url.includes('/thank-you/') && !url.includes('/lp/') && !url.includes('/preview-home/') && !/\/pricing\/international\/./.test(url), i18n: { defaultLocale: 'en', locales: { en: 'en-IN', hi: 'hi-IN' } } })],
  vite: { build: { assetsInlineLimit: 0 } }, // external JS only, so script-src can be 'self'
});
