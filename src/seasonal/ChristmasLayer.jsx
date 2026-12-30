import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import './christmas.css';

// Pages whose hero gets falling snow. Forms, legal pages and Book a Demo stay clear.
const SNOW_PAGES = new Set(['/', '/shippers', '/carriers', '/services', '/about']);
// Homepage cards that collect settled snow on their top edge.
const DRIFT_CARDS = '.sx-quote-stage, .sx-panel';

// Three depths: far flakes are small, faint and slow; near ones larger, softer and faster.
const DEPTHS = [
  { share: 0.5, r: [0.6, 1.2], v: [12, 22], a: [0.25, 0.45], sway: [4, 10] },
  { share: 0.35, r: [1.3, 2.2], v: [24, 40], a: [0.5, 0.75], sway: [8, 18] },
  { share: 0.15, r: [2.4, 3.6], v: [42, 62], a: [0.55, 0.85], sway: [12, 26] },
];
const pick = ([a, b]) => a + Math.random() * (b - a);

// Soft round flake sprites, one per depth, drawn once.
function sprite(soft) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d').createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(soft, 'rgba(255,255,255,.9)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  const ctx = c.getContext('2d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 32, 32);
  return c;
}

// front: over the hero only (masked at its lower edge). back: the whole homepage,
// behind its cards and text, so snow falls between sections without covering them.
function Snowfall({ back = false }) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext('2d');
    const sprites = [sprite(0.55), sprite(0.4), sprite(0.25)];
    let flakes = [], frame = 0, last = 0, w = 0, h = 0, visible = true, edge = -1;
    function size() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth; h = window.innerHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(back ? 70 : 110, Math.max(back ? 20 : 34, (w * h) / (back ? 26000 : 13000))));
      flakes = [];
      DEPTHS.forEach((d, depth) => {
        for (let i = 0; i < Math.round(count * d.share); i++) flakes.push({
          depth, x: Math.random() * w, y: Math.random() * h, r: pick(d.r), v: pick(d.v),
          a: pick(d.a), sway: pick(d.sway), phase: Math.random() * 6.28, spin: 0.5 + Math.random() * 0.8,
        });
      });
    }
    // The front layer is masked off at the first section's lower edge, so it never
    // falls over the calculator, forms or content below the hero.
    function region() {
      if (back) return true;
      const hero = document.querySelector('#main section');
      const bottom = Math.round(Math.min(h, hero ? hero.getBoundingClientRect().bottom : h * 0.9));
      if (bottom !== edge) {
        edge = bottom;
        const mask = `linear-gradient(to bottom, #000 ${Math.max(0, bottom - 140)}px, transparent ${Math.max(1, bottom)}px)`;
        el.style.maskImage = mask; el.style.webkitMaskImage = mask;
        el.style.visibility = bottom > 0 ? 'visible' : 'hidden';
      }
      return bottom > 0;
    }
    function tick(t) {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
      if (!visible || !region()) return;
      ctx.clearRect(0, 0, w, h);
      const wind = Math.sin(t / 7000) * 8; // a slow, gentle breeze
      for (const f of flakes) {
        f.y += f.v * dt; f.phase += dt * f.spin; f.x += wind * dt * (0.4 + f.depth * 0.3);
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x < -30) f.x += w + 60; else if (f.x > w + 30) f.x -= w + 60;
        const x = f.x + Math.sin(f.phase) * f.sway, s = f.r * 2.6;
        ctx.globalAlpha = f.a;
        ctx.drawImage(sprites[f.depth], x - s / 2, f.y - s / 2, s, s);
      }
    }
    size(); region();
    const onVis = () => { visible = !document.hidden; last = performance.now(); };
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', onVis);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', size);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [back]);
  return <canvas ref={canvas} className={'sx-xmas-snow' + (back ? ' is-back' : '')} aria-hidden="true" />;
}

// Deterministic randomness, so each card keeps its own drift shape across resizes.
function rng(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

// An irregular, rounded drift of settled snow for a card's top edge: thick in the
// middle, tapering over the rounded corners, its crown a chain of soft mounds.
// BASE is the card's top edge in the SVG; the snow overlaps 3 px onto the card.
const BASE = 30;
function driftSvg(width, radius, seed) {
  const rand = rng(seed);
  const T = Math.max(16, Math.min(25, width * 0.024));
  const start = Math.max(4, radius * 0.35), end = width - start, taper = radius + 40;
  const env = x => {
    const d = Math.min(x - start, end - x) / taper;
    const s = Math.max(0, Math.min(1, d));
    return s * s * (3 - 2 * s);
  };
  const pts = [[start, BASE]];
  for (let x = start + 10 + rand() * 12; x < end - 10; x += 18 + rand() * 34) {
    // Mostly soft mounds, with the occasional taller heap.
    const t = T * env(x) * (0.6 + 0.45 * rand() + (rand() < 0.18 ? 0.3 : 0));
    pts.push([x, BASE - Math.max(1.5, t)]);
  }
  pts.push([end, BASE]);
  // Catmull-Rom through the crown points, as cubic curves.
  let d = `M${start - 2},${BASE + 3} L${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  // Underside: the snow lip hangs slightly over the card's edge, a little unevenly.
  d += ` L${end + 2},${BASE + 3}`;
  for (let x = end - 24; x > start; x -= 24 + rand() * 20) d += ` Q${(x + 12).toFixed(1)},${(BASE + 4 + rand() * 2.5).toFixed(1)} ${x.toFixed(1)},${BASE + 3}`;
  d += ' Z';
  const id = 'd' + seed;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 40" preserveAspectRatio="none">
<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#ffffff"/><stop offset=".78" stop-color="#e9eff3"/><stop offset="1" stop-color="#bccad4"/></linearGradient>
<filter id="${id}s" x="-5%" y="-50%" width="110%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter></defs>
<path d="${d}" fill="#04140d" opacity=".45" transform="translate(0 3.5)" filter="url(#${id}s)"/>
<path d="${d}" fill="url(#${id}g)"/>
<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width=".8"/>
</svg>`;
}

// Settled snow on the homepage cards. Cards that clip their content get the drift
// beside them in their parent, at the same place.
function useDrifts(active) {
  useEffect(() => {
    if (!active) return;
    const made = [];
    const cards = [...document.querySelectorAll(DRIFT_CARDS)];
    function place(card, drift) {
      const host = drift.parentElement;
      const radius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0;
      const width = Math.round(card.offsetWidth);
      if (host === card) { drift.style.left = '-1px'; drift.style.top = `${-BASE - 1}px`; }
      else { drift.style.left = `${card.offsetLeft}px`; drift.style.top = `${card.offsetTop - BASE}px`; }
      drift.style.width = `${width + (host === card ? 2 : 0)}px`;
      if (drift.dataset.w !== String(width)) {
        drift.dataset.w = String(width);
        drift.innerHTML = driftSvg(width, radius, drift.dataset.seed * 1);
      }
    }
    cards.forEach((card, i) => {
      const clips = getComputedStyle(card).overflow !== 'visible';
      const host = clips ? card.parentElement : card;
      if (getComputedStyle(host).position === 'static') { host.style.position = 'relative'; host.dataset.xmasPos = '1'; }
      const drift = document.createElement('span');
      drift.className = 'sx-xmas-drift';
      drift.setAttribute('aria-hidden', 'true');
      drift.dataset.seed = String(97 + i * 131);
      host.appendChild(drift);
      made.push({ card, drift, host });
      place(card, drift);
    });
    const ro = new ResizeObserver(() => made.forEach(({ card, drift }) => place(card, drift)));
    made.forEach(({ card }) => ro.observe(card));
    return () => {
      ro.disconnect();
      made.forEach(({ drift, host }) => {
        drift.remove();
        if (host.dataset.xmasPos) { host.style.position = ''; delete host.dataset.xmasPos; }
      });
    };
  }, [active]);
}

// Temporary Christmas layer: a class on <html> switches on the decorations in
// christmas.css (Santa hat, settled snow over the logo, vans, warehouse and homepage
// cards), and hero pages get falling snow, skipped under reduced motion.
export default function ChristmasLayer() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '') || '/';
  const [home, setHome] = useState(null);
  useEffect(() => {
    document.documentElement.classList.add('sx-xmas');
    return () => document.documentElement.classList.remove('sx-xmas');
  }, []);
  // Wait for the homepage's lazy content before looking for its cards. The cards
  // are already in the prerendered HTML, so finding them is not enough: App's
  // Ready marks <html data-sx-page> once React has hydrated or mounted the page.
  // Adding the drifts before that fails hydration (React error #418).
  useEffect(() => {
    if (path !== '/') { setHome(null); return; }
    let timer;
    const find = () => {
      const root = document.documentElement.dataset.sxPage === '/' && document.querySelector('.sx-home');
      if (root && document.querySelector(DRIFT_CARDS)) setHome(root); else timer = setTimeout(find, 150);
    };
    find();
    return () => clearTimeout(timer);
  }, [path]);
  useDrifts(home);
  const calm = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !SNOW_PAGES.has(path)) return null;
  return <>
    <Snowfall />
    {home && createPortal(<Snowfall back />, home)}
  </>;
}
