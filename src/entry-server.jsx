import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used only at build time by scripts/prerender.mjs to produce static HTML
// for crawlers that do not execute JavaScript.
export function render(pathname, lang) {
  return renderToString(
    <React.StrictMode>
      <App initialPath={pathname} initialLang={lang} />
    </React.StrictMode>
  );
}
