// Prerenders every public route into static HTML after `vite build`:
// dist/index.html for "/", dist/<route>.html for the others, each with its
// own title, description, canonical and social tags from src/seo/routes.js.
// dist/app.html stays the untouched SPA shell for anything else.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
fs.writeFileSync(path.join(dist, 'app.html'), shell);

const { render, routes } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const route of Object.keys(routes.ROUTES)) {
  const html = await render(route);
  if (html.length < 4000 || !/<h1[\s>]/.test(html)) throw new Error(`Prerender of ${route} looks incomplete (${html.length} bytes)`);
  const m = routes.metaFor(route);
  const ld = route === '/' ? [
    { '@context': 'https://schema.org', '@type': 'Organization', name: 'Smart Expedite Inc.', url: `${routes.SITE}/`, logo: `${routes.SITE}/assets/Logo.jpg`, slogan: 'Direct. Transparent. Secure.' },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Smart Expedite Marketplace', url: `${routes.SITE}/` },
  ] : [{ '@context': 'https://schema.org', '@type': 'WebPage', name: m.title, url: m.url, isPartOf: { '@type': 'WebSite', name: 'Smart Expedite Marketplace', url: `${routes.SITE}/` } }];
  const head = `
  <title>${esc(m.title)}</title>
  <meta name="description" content="${esc(m.description)}">
  <link rel="canonical" href="${m.url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Smart Expedite">
  <meta property="og:title" content="${esc(m.title)}">
  <meta property="og:description" content="${esc(m.description)}">
  <meta property="og:url" content="${m.url}">
  <meta property="og:image" content="${m.image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(m.title)}">
  <meta name="twitter:description" content="${esc(m.description)}">
  <meta name="twitter:image" content="${m.image}">
  <meta name="theme-color" content="#ffffff">${route === '/' ? '\n  <link rel="preload" href="/assets/home/logo.webp" as="image" type="image/webp">' : ''}
  <script type="application/ld+json">${JSON.stringify(ld)}</script>`;
  const out = shell
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace('</head>', `${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${route}">${html}</div>`);
  // dist/<route>.html (not <route>/index.html): Cloudflare Pages serves it at the
  // slash-less URL used by the canonical tags and sitemap, with no 308 to "/<route>/".
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.slice(1) + '.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, out);
  console.log(`prerendered ${route.padEnd(11)} ${(html.length / 1024).toFixed(1)} KB`);
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('SPA shell written to dist/app.html');
