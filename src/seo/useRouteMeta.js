import { useEffect } from 'react';
import { metaFor } from './routes.js';

function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) { el = create(); document.head.appendChild(el); }
  el.setAttribute(attr, value);
}
const meta = (key, val) => () => { const m = document.createElement('meta'); m.setAttribute(key, val); return m; };

/** Title, description, canonical and social tags for a route (client-side navigation). */
export function useRouteMeta(path) {
  useEffect(() => {
    const m = metaFor(path);
    document.title = m.title;
    setTag('meta[name="description"]', meta('name', 'description'), 'content', m.description);
    setTag('link[rel="canonical"]', () => { const l = document.createElement('link'); l.rel = 'canonical'; return l; }, 'href', m.url);
    setTag('meta[property="og:title"]', meta('property', 'og:title'), 'content', m.title);
    setTag('meta[property="og:description"]', meta('property', 'og:description'), 'content', m.description);
    setTag('meta[property="og:url"]', meta('property', 'og:url'), 'content', m.url);
    setTag('meta[property="og:image"]', meta('property', 'og:image'), 'content', m.image);
    setTag('meta[name="twitter:card"]', meta('name', 'twitter:card'), 'content', 'summary_large_image');
  }, [path]);
}
