import { getRouteSeo } from '../data/seoConfig';

function isPreviewDeploymentHost() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname || '';
  return host.endsWith('.github.io');
}

function setMetaTag(attr, name, content) {
  if (typeof document === 'undefined' || !content) return;
  let tag = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(href) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (link) link.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(schema) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('vlegal-jsonld');
  if (!schema) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = 'vlegal-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applyRouteSeo(pathname) {
  if (typeof document === 'undefined') return;
  const seo = getRouteSeo(pathname);
  const robotsDirective = isPreviewDeploymentHost() ? 'noindex, nofollow' : seo.robots;

  document.title = seo.title;
  setMetaTag('name', 'description', seo.description);
  setMetaTag('name', 'robots', robotsDirective);
  setCanonical(seo.canonical);

  setMetaTag('property', 'og:site_name', 'VLegal');
  setMetaTag('property', 'og:type', seo.ogType || 'website');
  setMetaTag('property', 'og:title', seo.title);
  setMetaTag('property', 'og:description', seo.description);
  setMetaTag('property', 'og:url', seo.canonical);
  setMetaTag('property', 'og:image', seo.ogImage);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', seo.title);
  setMetaTag('name', 'twitter:description', seo.description);
  setMetaTag('name', 'twitter:image', seo.ogImage);

  setJsonLd(seo.schema);
}

export function renderSeoHeadMarkup(pathname) {
  const seo = getRouteSeo(pathname);
  const esc = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const lines = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${esc(seo.robots)}" />`,
    seo.canonical ? `<link rel="canonical" href="${esc(seo.canonical)}" />` : null,
    `<meta property="og:site_name" content="VLegal" />`,
    `<meta property="og:type" content="${esc(seo.ogType || 'website')}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    seo.canonical ? `<meta property="og:url" content="${esc(seo.canonical)}" />` : null,
    `<meta property="og:image" content="${esc(seo.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(seo.ogImage)}" />`,
  ].filter(Boolean);

  if (seo.schema) {
    lines.push(
      `<script id="vlegal-jsonld" type="application/ld+json">${JSON.stringify(seo.schema)}</script>`
    );
  }

  return lines.join('\n    ');
}
