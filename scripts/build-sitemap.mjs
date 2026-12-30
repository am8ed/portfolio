// Regenerates public/sitemap.xml from src/seo.js so the sitemap can never
// drift from the routes the site actually serves (English + Arabic pairs).
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';
import { ROUTES, urlFor } from '../src/seo.js';

const lastmod = (function () {
  try {
    return execSync('git log -1 --format=%cs -- src/seo.js', { encoding: 'utf8' }).trim();
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
})();
const priority = { '/': '1.0', '/projects': '0.9', '/services': '0.9', '/contact': '0.8' };

const entries = [];
for (const route of ROUTES) {
  const en = urlFor(route.path, 'en');
  const ar = urlFor(route.path, 'ar');
  for (const loc of [en, ar]) {
    entries.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority[route.path] || '0.7'}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
  </url>`);
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

fs.writeFileSync(path.resolve('public/sitemap.xml'), xml);
console.log(`sitemap: ${entries.length} urls`);
