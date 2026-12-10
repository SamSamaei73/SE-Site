import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// `vite preview` mirrors the static host (see public/_redirects): a prerendered
// route's own dist/<route>/index.html first, then the SPA shell dist/app.html.
function redirectContact(server) {
  server.middlewares.use((req, res, next) => {
    const url = new URL(req.url, 'http://localhost');
    if (!['/contact', '/contact/', '/contact.html'].includes(url.pathname)) return next();
    res.writeHead(301, { Location: '/about' + url.search + '#contact-support' });
    res.end();
  });
}

function previewLikeHost() {
  return {
    name: 'preview-like-host',
    configureServer: redirectContact,
    configurePreviewServer(server) {
      redirectContact(server);
      const dist = path.resolve('dist');
      server.middlewares.use((req, _res, next) => {
        const url = new URL(req.url, 'http://x');
        if (path.extname(url.pathname) || url.pathname === '/website-api/reviews' || url.pathname.startsWith('/contact-api')) return next();
        const clean = url.pathname.replace(/\/+$/, '') || '/';
        const routeFile = clean === '/' ? 'index.html' : path.join(clean.slice(1), 'index.html');
        const target = fs.existsSync(path.join(dist, routeFile)) ? `/${routeFile}` : '/app.html';
        req.url = target + url.search;
        next();
      });
    },
  };
}

// Local-only proxy to the contact worker (it allows only the production origin).
const serviceProxy = {
  '^/website-api/reviews(?:\\?|$)': { target: process.env.REVIEW_SERVICE_ORIGIN || 'http://127.0.0.1:8799', changeOrigin: true },
  '/contact-api': {
    target: 'https://smartexpedite-contact.fbaghaeinaeini.workers.dev',
    changeOrigin: true,
    rewrite: p => p.replace(/^\/contact-api/, ''),
  },
};

export default defineConfig(({ isSsrBuild }) => ({
  build: isSsrBuild ? {} : { rollupOptions: { input: ['index.html', 'truck-rate-map.html', 'embed/truck-rate-map.html'] } },
  resolve: { alias: { '@': path.resolve('src') } },
  plugins: [react(), tailwindcss(), previewLikeHost()],
  server: { port: 5173, open: false, proxy: serviceProxy },
  preview: { proxy: serviceProxy },
}));
