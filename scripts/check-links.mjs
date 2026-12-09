// Every internal link, anchor and asset reference in dist/ must resolve. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk('dist');
const pages = files.filter((f) => f.endsWith('.html') && !f.endsWith('404.html'));
const ids = new Map(pages.map((f) => [f, new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const resolve = (p) => { const f = join('dist', p.replace(/\/$/, ''), p.endsWith('/') ? 'index.html' : ''); return existsSync(f) && statSync(f).isFile() ? f : existsSync(join('dist', p)) && statSync(join('dist', p)).isFile() ? join('dist', p) : null; };
let bad = 0;
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const cur = '/' + f.split(sep).join('/').replace(/^dist\//, '').replace(/index\.html$/, '');
  for (const m of html.matchAll(/(?:href|src)="([^"#][^"]*|#[^"]*)"|content="((?:https:\/\/groww-it\.com)?\/[^"]*)"/g)) {
    let u = (m[1] ?? m[2]).replace(/^https:\/\/groww-it\.com(?=\/|$)/, '') || '/';
    if (/^(https?:|mailto:|tel:|data:|\[\[NEEDED)/.test(u) || u.startsWith('//')) continue;
    const [path, hash] = u.split('#'); const target = path ? resolve(path.split('?')[0]) : f;
    if (!target) { console.log(`BROKEN ${cur} -> ${u}`); bad++; continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) { console.log(`NO ANCHOR ${cur} -> ${u}`); bad++; }
  }
}
console.log(bad ? `${bad} broken` : `all internal links resolve on ${pages.length} pages`);
process.exit(bad ? 1 : 0);
