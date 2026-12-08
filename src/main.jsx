import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/variables.css';
import './styles/globals.css';
import './styles/animations.css';
import { normalizePathname } from './data/seoConfig';
import App from './App';

const rootEl = document.getElementById('root');
const appElement = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

const ssrRoute = rootEl?.dataset?.ssrRoute;
const currentPath =
  typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/';
const canHydrate =
  Boolean(rootEl?.firstElementChild) &&
  (!ssrRoute || normalizePathname(ssrRoute) === currentPath);

if (canHydrate && rootEl) {
  hydrateRoot(rootEl, appElement);
} else if (rootEl) {
  createRoot(rootEl).render(appElement);
}
