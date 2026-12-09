import { useEffect, useRef, useState } from 'react';
import { buildRoute, lengthAtY, pointAt } from './geometry.js';
import { DockUnderpass, VanTop } from './scene.jsx';
const MOBILE = 760;

/**
 * The decorative world behind the journey: road, roadside markers and the van.
 * It measures the real content ([data-route-*] and [data-solid] elements) and
 * rebuilds the route whenever any of them resizes (viewport, fonts, images).
 * The van is moved by writing transforms directly, so scrolling never
 * re-renders React, and never touches the quote form.
 */
export default function SceneLayers({ rootRef }) {
  const [layout, setLayout] = useState(null);
  const routeRef = useRef(null);
  const pinsRef = useRef(null);
  const vanRef = useRef(null);
  const state = useRef({ current: 0, target: 0, raf: 0, reduce: false });

  // ---------------------------------------------------------------- measure
  // A passive effect: the parent's ref is attached only after children's layout effects.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    let mounted = true;
    const measure = () => {
      if (!mounted) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let next;
        try { next = computeLayout(root); } catch (err) { console.error('sx layout', err); return; }
        if (!next) return;
        routeRef.current = next.route;
        setLayout(prev => (prev && prev.key === next.key ? prev : next));
        // Re-anchor on the new geometry instead of easing across the change.
        const st = state.current;
        st.target = targetLength(root, next.route, st.reduce);
        st.current = st.target;
        paintVan(st.current);
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    root.querySelectorAll('[data-route-stage],[data-route],[data-solid]').forEach(el => ro.observe(el));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    window.addEventListener('load', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      mounted = false;
      ro.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
    };
  }, [rootRef]);

  // ---------------------------------------------------------------- drive
  useEffect(() => {
    const st = state.current;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      st.reduce = mq.matches;
      if (st.reduce) { cancelAnimationFrame(st.raf); st.raf = 0; }
      onScroll();
    };
    // Eased follow with a speed limit: a long jump (a fast flick, an in-page
    // link) becomes a quick drive along the road instead of a teleport.
    let last = 0;
    const tick = now => {
      const dt = last ? Math.min(48, now - last) : 16;
      last = now;
      const diff = st.target - st.current;
      const eased = diff * (1 - Math.pow(0.84, dt / 16.7));
      const cap = 90 * (dt / 16.7); // ~5.4px of road per ms
      let step = Math.abs(diff) < 0.5 ? diff : Math.sign(eased) * Math.min(Math.abs(eased), cap);
      // Slow down in tight bends, like a real vehicle: at most ~25° of turn per frame.
      const route = routeRef.current;
      if (route && Math.abs(step) > 4) {
        const a0 = pointAt(route, st.current).angle;
        for (let k = 0; k < 6; k++) {
          let turn = pointAt(route, st.current + step).angle - a0;
          while (turn > Math.PI) turn -= 2 * Math.PI;
          while (turn < -Math.PI) turn += 2 * Math.PI;
          if (Math.abs(turn) <= 0.44 || Math.abs(step) <= 4) break;
          step /= 2;
        }
      }
      st.current += step;
      paintVan(st.current);
      if (Math.abs(st.target - st.current) > 0.5) st.raf = requestAnimationFrame(tick);
      else { st.raf = 0; last = 0; }
    };
    function onScroll() {
      const route = routeRef.current;
      if (!route || !rootRef.current) return;
      st.target = targetLength(rootRef.current, route, st.reduce);
      if (st.reduce) {
        st.current = st.target;
        paintVan(st.current);
        return;
      }
      if (!st.raf) st.raf = requestAnimationFrame(tick);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    mq.addEventListener('change', apply);
    apply();
    return () => {
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', apply);
      cancelAnimationFrame(st.raf);
    };
  }, [rootRef]);

  function paintVan(len) {
    const route = routeRef.current;
    const van = vanRef.current;
    if (!route || !van) return;
    const p = pointAt(route, len);
    van.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.angle}rad)`;
    van.style.opacity = '1';
    const emergence = len / route.portalDepth;
    van.style.filter = emergence < 1 ? `brightness(${.46 + .54 * emergence})` : '';
    // The van starts inside the covered lane. Its tail must not protrude
    // through the back edge of the foreshortened roof in the dock photograph.
    if (emergence < .4) van.style.setProperty('--portal-clip', `inset(-150% -150% -150% ${34 - 85 * emergence}%)`);
    else van.style.removeProperty('--portal-clip');
    for (const marker of pinsRef.current?.children || []) {
      marker.classList.toggle('is-near', !state.current.reduce && Math.abs(len - Number(marker.dataset.distance)) < Math.min(145, window.innerHeight * .2));
    }
  }

  useEffect(() => { if (layout) paintVan(state.current.current); }, [layout]);

  const w = layout?.width || 0, h = layout?.height || 0;
  return (
    <div className="sx-layers" aria-hidden="true">
      <svg className="sx-road" width={w} height={h} viewBox={`0 0 ${w} ${h}`} focusable="false">
        {layout && (
          <>
            <defs>
              {/* Seamless asphalt grain, painted in page coordinates so every stroke lines up. */}
              <pattern id="sx-asphalt" patternUnits="userSpaceOnUse" width="256" height="256">
                <image href="/assets/home/scene/asphalt.webp" width="256" height="256" />
              </pattern>
            </defs>
            <path d={layout.route.d} className="sx-road-shadow" style={{ strokeWidth: layout.road + 14 }} />
            <path d={layout.route.d} className="sx-road-shoulder" style={{ strokeWidth: layout.road + 5 }} />
            <path d={layout.route.d} className="sx-road-body" style={{ strokeWidth: layout.road }} />
            {/* Two thin edge lines inset from the shoulder: a light stroke covered by a narrower asphalt stroke. */}
            <path d={layout.route.d} className="sx-road-lines" style={{ strokeWidth: layout.road - 9 }} />
            <path d={layout.route.d} className="sx-road-body" style={{ strokeWidth: layout.road - 13 }} />
            <path d={layout.route.d} className="sx-road-dash" />
          </>
        )}
      </svg>
      <div className="sx-pins" ref={pinsRef}>
        {layout?.pins.map(p => (
          <span key={p.label} className={'sx-milestone' + (p.left ? ' reads-left' : '')}
            data-distance={p.distance} style={{ left: p.x, top: p.y, '--sign-space': p.space + 'px' }}>
            <span>{p.label}</span>
          </span>
        ))}
      </div>
      <div className="sx-van" ref={vanRef} style={{ opacity: 0 }}>
        <div className="sx-van-inner" style={{ width: layout?.van || 92 }}>
          <VanTop width={layout?.van || 92} />
        </div>
      </div>
      {layout && <DockUnderpass start={layout.route.start} road={layout.road} van={layout.van} />}
    </div>
  );
}

function targetLength(root, route, reducedMotion) {
  const scroll = -root.getBoundingClientRect().top;
  const vh = window.innerHeight;
  // Switch between two parked poses only while both stops are off screen.
  if (reducedMotion) return scroll > route.start.y + vh * .15 ? route.length : 0;
  // Start underneath the dock even on very tall screens. Reach the doorstep
  // with the photo around eye level, then stay parked as the reader continues.
  const early = Math.max(0, vh * .56 - route.start.y) * Math.max(0, 1 - scroll / vh);
  const focus = scroll + vh * .56 - early;
  const arrival = Math.max(0, Math.min(1, (focus - route.end.y + vh) / (vh * .7)));
  return lengthAtY(route, focus + vh * .13 * arrival);
}

function computeLayout(root) {
  const box = root.getBoundingClientRect();
  const width = box.width, height = root.offsetHeight;
  if (!width) return null;
  const relative = el => {
    const r = el.getBoundingClientRect();
    return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
  };
  const start = relative(root.querySelector('[data-route="start"]'));
  const end = relative(root.querySelector('[data-route="end"]'));
  const mobile = width < MOBILE;
  const van = Math.round(Math.max(48, Math.min(100, width * .078)));
  const road = Math.round(van * .57);
  const stages = [...root.querySelectorAll('[data-route-stage]')];
  const controls = [start, { x: start.x, y: start.y + van * .95 }];
  const stops = [];
  for (const el of stages) {
    const r = relative(el);
    const right = el.dataset.side === 'left';
    const verge = right ? r.x + r.w : r.x;
    const lane = right ? (width + verge) / 2 : verge / 2;
    const x = mobile ? lane : Math.max(width * .14, Math.min(width * .86, lane));
    const bow = mobile ? 10 : Math.min(60, width * .034);
    const sign = right ? 1 : -1;
    controls.push(
      { x: x - sign * bow, y: r.y + r.h * .15 },
      { x: x + sign * bow, y: r.y + r.h * .50 },
      { x: x - sign * bow, y: r.y + r.h * .83 },
    );
    if (el.dataset.pin) stops.push({ label: el.dataset.pin, y: width < 1080
      ? r.y - 32 : r.y + r.h * .53 });
  }
  const photo = relative(root.querySelector('.sx-handover img'));
  const approachX = mobile ? end.x : Math.max(width * .12, end.x - width * .12);
  controls.push({ x: approachX, y: photo.y - 24 }, { x: approachX, y: end.y - Math.min(150, width * .18) }, end);
  const route = { ...buildRoute(controls), portalDepth: van * .85 };
  stops.push({ label: 'Delivery', y: end.y });
  const pins = stops.map(({ label, y }) => {
    const distance = lengthAtY(route, y);
    const p = pointAt(route, distance);
    const left = label === 'Delivery' ? !mobile : (width < 1080 ? p.x > width / 2 : p.x < width / 2);
    // Place the dot on the shoulder, with its label reading toward clear ground.
    const side = left ? -1 : 1;
    const offset = road / 2 + 5;
    const x = p.x + side * Math.sin(p.angle) * offset;
    return { label, distance, left, x, space: (left ? x : width - x) - 13,
      y: p.y - side * Math.cos(p.angle) * offset + (label === 'Delivery' ? van * .42 : 0) };
  });
  return { key: width + '/' + height + route.d, width, height, route, pins, road, van };
}
