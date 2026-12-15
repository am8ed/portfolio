// Build-time prerender: writes one static HTML file per route per language,
// each with its own title, description, canonical, hreflang and JSON-LD.
// Crawlers that do not run JavaScript get real content; the SPA still boots
// on top of it for visitors.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROUTES, headFor, urlFor } from '../src/seo.js';

const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const entryName = fs
  .readdirSync(ssrDir)
  .find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
if (!entryName) throw new Error('dist-ssr/entry-server.js not found - run the SSR build first');
// Absolute paths must be file:// URLs before import() — otherwise Windows
// throws ERR_UNSUPPORTED_ESM_URL_SCHEME and the whole build dies after the
// client bundle is already written.
const { render } = await import(pathToFileURL(path.join(ssrDir, entryName)).href);

let written = 0;
function writePage(routePath, lang) {
  const body = render(routePath, lang);
  const rel = new URL(urlFor(routePath, lang)).pathname;
  const file = rel === '/' ? path.join(distDir, 'index.html') : path.join(distDir, `${rel.replace(/^\//, '')}.html`);

  let page = template.replace('<!--SEO_HEAD-->', headFor(routePath, lang));
  page = page.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (lang === 'ar') page = page.replace('<html lang="en" dir="ltr"', '<html lang="ar" dir="rtl"');

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  written += 1;
}

for (const route of ROUTES) {
  writePage(route.path, 'en');
  writePage(route.path, 'ar');
}

console.log(`prerendered ${written} pages (${ROUTES.length} routes x 2 languages)`);
