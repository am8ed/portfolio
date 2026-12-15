# Amged Sayed — Portfolio (am8ed.site)

Personal site of **Amged Sayed**, full-stack web developer in Cairo. React 19 + Vite 8 +
Tailwind CSS v4, bilingual (English / Arabic RTL), statically prerendered at build time.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | sitemap → client bundle → SSR bundle → prerender 22 pages (11 routes × 2 languages) |
| `npm run lint` | oxlint (must stay at zero warnings) |
| `npm run preview` | serve the built `dist/` |
| `npm run seo:sitemap` | regenerate `public/sitemap.xml` from `src/seo.js` |

`npm run build` requires Node 20+ and must print `prerendered 22 pages` — if it prints
fewer, add the new route to `ROUTES` in `src/seo.js` first.

## Where things live

```
src/seo.js          single source of truth: routes, titles, descriptions, JSON-LD, FAQ
src/App.jsx         router + every page view
src/index.css       theme tokens, surfaces, chips, fields, motion
scripts/prerender.mjs   writes one static HTML file per route per language
scripts/build-sitemap.mjs  sitemap from ROUTES
middleware.js       Accept: text/markdown → llms-full.txt (Vercel edge)
public/.well-known  agent/MCP/OpenAPI descriptors, llms.txt, llms-full.txt
```

### Adding a page

1. Add the route + copy to `ROUTES` in `src/seo.js`.
2. Add the view in `App.jsx`, keyed off `currentPath`.
3. Add the rewrite to `vercel.json` (`/path → /path.html`).
4. `npm run build` and confirm the page count went up by 2.

## Theming

Colours come from CSS variables on `:root` (dark, the default) and `html.light`.
Components never branch on the theme in JS; they use the semantic classes
`.page`, `.panel`, `.card`, `.text-body`, `.text-muted`, `.chip`, `.field`,
`.btn-soft`, `.mini-card`, `.link`. An inline script in `index.html` resolves the
theme before the first paint, and `App.jsx` only toggles `html.light` + persists
the choice.

## Deploy

Vercel deploys from GitHub (`main`). `vercel.json` supplies the clean-URL rewrites,
the `Link` headers and the markdown negotiation. GitHub Pages (CNAME, `.nojekyll`,
`gh-pages`) is no longer used.

## Contact form

The form posts JSON to a Formspree endpoint. The production form is baked in as
the default in `src/App.jsx`; set `VITE_FORMSPREE_ENDPOINT` (see `.env.example`)
only to override it. An empty endpoint falls back to opening a `mailto:` draft,
so the button never dead-ends. A hidden honeypot field plus Formspree's own
filtering handles spam.

## Analytics

Umami loads deferred from `cloud.umami.is` in `index.html` (site id
`a6cc53a1-…`). It is cookieless, so no consent banner is needed. Custom events
sent from `App.jsx` via `window.umami?.track()`:

| Event | Fires on |
|---|---|
| `cv-download` | resume download |
| `whatsapp-click` | WhatsApp button on the contact page |
| `email-copy` | copy-email button |
| `contact-submit` | successful Formspree submission |

Route changes are tracked automatically — the Umami script patches
`history.pushState`.

## Fonts

Both faces are self-hosted in `public/fonts` and declared with `unicode-range`,
so a page only downloads what it renders:

- `plus-jakarta-sans-latin.woff2` — 27KB variable file, every weight, Latin.
- `plex-arabic-400/500/600/700.woff2` — IBM Plex Sans Arabic, fetched only on
  pages that render Arabic.
