// Lists every remaining TODO(DETAILS.md …) in the built site, by page.
// Run `npm run build` first, then `npm run todos`.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(dist)) {
  console.error('No dist/ folder – run `npm run build` first.');
  process.exit(1);
}
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
  });

let total = 0;
for (const file of walk(dist).sort()) {
  const found = [...readFileSync(file, 'utf8').matchAll(/<!-- TODO\(DETAILS\.md: (.*?)\) -->/g)].map((m) => m[1]);
  if (!found.length) continue;
  const page = '/' + relative(dist, file).replace(/index\.html$/, '');
  console.log(`\n${page}`);
  const counts = new Map();
  for (const f of found) counts.set(f, (counts.get(f) ?? 0) + 1);
  for (const [f, n] of counts) console.log(`  - ${f}${n > 1 ? ` (×${n})` : ''}`);
  total += counts.size;
}
for (const f of ['site.config.mjs', 'src/data/site.ts']) {
  const src = readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const found = [...src.matchAll(/TODO\(DETAILS\.md: (.*?)\)/g)].map((m) => m[1]);
  if (found.length) {
    console.log(`\n${f} (site-wide)`);
    for (const x of found) console.log(`  - ${x}`);
    total += found.length;
  }
}
console.log(`\n${total} item(s) still to fill in or confirm.`);
