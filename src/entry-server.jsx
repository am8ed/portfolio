import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { STATIC_VIEWS } from './views/static.js';

// Used only at build time by scripts/prerender.mjs to produce static HTML
// for crawlers that do not execute JavaScript.
export function render(pathname, lang) {
  return renderToString(
    <React.StrictMode>
      <App initialPath={pathname} initialLang={lang} views={STATIC_VIEWS} />
    </React.StrictMode>
  );
}
