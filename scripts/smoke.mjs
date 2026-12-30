// Verifies every prerendered page exists and carries real content.
// Run after `npm run build`:  node scripts/smoke.mjs
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const routes = [
  '/', '/about', '/projects', '/projects/3atlan', '/projects/wa-sender',
  '/projects/shamtours', '/services', '/web-development', '/digital-marketing',
  '/insights', '/contact'
];

let failed = 0;
function check(rel) {
  const file = rel === '/' ? path.join(dist, 'index.html') : path.join(dist, `${rel.replace(/^\//, '')}.html`);
  if (!fs.existsSync(file)) { console.error('MISSING', file); failed++; return; }
  const html = fs.readFileSync(file, 'utf8');
  if (!/<h1[\s>]/.test(html)) { console.error('NO H1', file); failed++; }
  if (html.includes('aria-busy="true"')) { console.error('FALLBACK', file); failed++; }
  const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words < 80) { console.error('THIN', file, words); failed++; }
}

for (const r of routes) {
  check(r);
  check('/ar' + (r === '/' ? '' : r));
}

if (failed) { console.error(`smoke: ${failed} problem(s)`); process.exit(1); }
console.log(`smoke: ${routes.length * 2} pages ok`);
