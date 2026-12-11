// Second build in US dollars, copied to dist/usd/ for the Worker to serve to visitors outside India.
// Fails the build if any of our rupee prices is left in a page that gets swapped.
import { execSync } from 'node:child_process';
import { cpSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const out = '.usd';
execSync(`npx astro build --outDir ${out}`, { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CURRENCY: 'usd' } });
cpSync(`${out}/_astro`, 'dist/_astro', { recursive: true, force: false });
cpSync(out, 'dist/usd', { recursive: true, filter: (src) => !src.includes('_astro') && (!/\.[a-z0-9]+$/i.test(src.slice(out.length)) || src.endsWith('.html')) });
rmSync(out, { recursive: true, force: true });

// These keep one version for everyone (see worker/index.ts), so rupees there are expected.
const kept = /^(pricing|terms|privacy-policy)\//;
const ours = /₹\s?(2,999|9,999|12,000|15,000|24,999|35,000|39,999|49,999|75,000)/;
const left = readdirSync('dist/usd', { recursive: true }).filter((f) => f.endsWith('.html'))
  .filter((f) => !kept.test(f.split(sep).join('/')) && ours.test(readFileSync(join('dist/usd', f), 'utf8')));
if (left.length) { console.error(`Rupee prices left in the US dollar pages: ${left.join(', ')}`); process.exit(1); }
console.log('US dollar copy written to dist/usd');
