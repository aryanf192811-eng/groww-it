// Fails while any [[NEEDED marker is left in the built site. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
if (!existsSync(dist)) { console.error('No dist/ folder. Run `npm run build` first.'); process.exit(2); }

const hits = new Map();
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|xml|txt|json|js|css|svg)$/.test(e.name)) {
      for (const m of readFileSync(p, 'utf8').matchAll(/\[\[NEEDED[^\]]*\]\]/g)) {
        const key = `${m[0]}`;
        hits.set(key, [...(hits.get(key) ?? []), p.replace(/\\/g, '/')]);
      }
    }
  }
};
walk(dist);

if (hits.size === 0) { console.log('check:launch passed: no [[NEEDED markers left.'); process.exit(0); }
console.error(`check:launch FAILED: ${hits.size} missing fact(s) still in the built site:\n`);
for (const [marker, files] of hits) console.error(`  ${marker}\n    in ${[...new Set(files)].join(', ')}`);
process.exit(1);
