import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { renderSeoHeadMarkup } from './utils/seoHead';
export { INDEXABLE_ROUTES, PRODUCTION_ORIGIN, SITE_LASTMOD } from './data/seoConfig';

export function renderRoute(pathname) {
  const appHtml = renderToString(
    <React.StrictMode>
      <App staticPathname={pathname} />
    </React.StrictMode>
  );
  const headHtml = renderSeoHeadMarkup(pathname);
  return { appHtml, headHtml };
}
