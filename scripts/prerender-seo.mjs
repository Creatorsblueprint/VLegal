import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  const entryServerUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { renderRoute, INDEXABLE_ROUTES, PRODUCTION_ORIGIN, SITE_LASTMOD } = await import(
    entryServerUrl
  );
  const PRERENDER_ROUTES = [...INDEXABLE_ROUTES, '/design-proposal', '/seo-plan', '/404'];
  const CUSTOM_DOMAIN = PRODUCTION_ORIGIN.replace(/^https?:\/\//, '');

  for (const routePath of PRERENDER_ROUTES) {
    const { appHtml, headHtml } = renderRoute(routePath);
    const htmlWithHead = template.replace(
      /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
      headHtml
    );
    const htmlWithRouteAttr = htmlWithHead.replace(
      '<div id="root"><!--APP_HTML--></div>',
      `<div id="root" data-ssr-route="${routePath}">${appHtml}</div>`
    );
    const finalHtml = htmlWithRouteAttr;

    let outFile;
    if (routePath === '/') {
      outFile = path.join(distDir, 'index.html');
    } else if (routePath === '/404') {
      outFile = path.join(distDir, '404.html');
    } else {
      const cleanRel = routePath.replace(/^\/+/, '');
      outFile = path.join(distDir, cleanRel, 'index.html');
    }

    await fs.mkdir(path.dirname(outFile), { recursive: true });
    await fs.writeFile(outFile, finalHtml, 'utf-8');
  }

  // Generate XML sitemap for all canonical indexable routes
  const sitemapUrls = INDEXABLE_ROUTES.map((routePath) => {
    const loc = routePath === '/' ? `${PRODUCTION_ORIGIN}/` : `${PRODUCTION_ORIGIN}${routePath}`;
    let priority = '0.8';
    let changefreq = 'monthly';
    if (routePath === '/') {
      priority = '1.0';
      changefreq = 'weekly';
    } else if (
      routePath === '/about-vlegal/vishal-tinani' ||
      routePath === '/expertise' ||
      routePath === '/impact'
    ) {
      priority = '0.9';
      changefreq = 'monthly';
    } else if (routePath === '/disclaimer' || routePath === '/privacy-policy') {
      priority = '0.3';
      changefreq = 'yearly';
    }

    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${SITE_LASTMOD}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapUrls,
    '</urlset>',
    '',
  ].join('\n');

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /design-proposal',
    'Disallow: /seo-plan',
    'Disallow: /404',
    '',
    `Sitemap: ${PRODUCTION_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');

  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  await fs.writeFile(path.join(distDir, 'CNAME'), `${CUSTOM_DOMAIN}\n`, 'utf-8');
  await fs.writeFile(path.join(distDir, '.nojekyll'), '', 'utf-8');
  await fs.writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  await fs.writeFile(path.join(publicDir, 'CNAME'), `${CUSTOM_DOMAIN}\n`, 'utf-8');
  await fs.writeFile(path.join(publicDir, '.nojekyll'), '', 'utf-8');

  // Remove temporary SSR bundle so dist stays clean
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender-seo] Generated ${PRERENDER_ROUTES.length} HTML routes, sitemap.xml (${INDEXABLE_ROUTES.length} URLs), and robots.txt.`
  );
}

run().catch((err) => {
  console.error('[prerender-seo] Failed:', err);
  process.exit(1);
});
