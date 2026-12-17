import { useEffect, useRef, useState } from 'react';
import { buildRoute, lengthAtY, pointAt } from './geometry.js';
import { VanTop } from './scene.jsx';
import { CHECKPOINTS } from './checkpoints.js';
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
  const popupsRef = useRef(null);
  const clearanceRef = useRef({ popup: null, value: 1 });
  const vanRef = useRef(null);
  const parkedRef = useRef(null);
  const state = useRef({ current: 0, target: 0, raf: 0, reduce: false });

  // ---------------------------------------------------------------- measure
  // A passive effect: the parent's ref is attached only after children's layout effects.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    parkedRef.current = root.querySelector('.sx-yard-parked');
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
        clearanceRef.current.popup = null;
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
      if (Math.abs(st.target - st.current) <= .5) st.current = st.target;
      paintVan(st.current);
      if (Math.abs(st.target - st.current) > 0.5) st.raf = requestAnimationFrame(tick);
      else { st.raf = 0; last = 0; }
    };
    function onScroll() {
      clearanceRef.current.popup = null;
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
    // Recheck available space if a fixed support/consent surface opens or closes
    // while the reader is stationary at a checkpoint.
    const changes = new MutationObserver(onScroll);
    const helper = document.querySelector('.sx-helper');
    if (helper) {
      changes.observe(helper.parentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['open'] });
    }
    mq.addEventListener('change', apply);
    apply();
    return () => {
      window.removeEventListener('scroll', onScroll);
      changes.disconnect();
      mq.removeEventListener('change', apply);
      cancelAnimationFrame(st.raf);
    };
  }, [rootRef]);

  function paintVan(len) {
    const route = routeRef.current;
    const van = vanRef.current;
    if (!route || !van) return;
    const p = pointAt(route, len);
    const progressToRoad = Math.min(1, len / route.handoffLength);
    const blend = Math.max(0, Math.min(1, (progressToRoad - .62) / .30));
    const fade = blend * blend * (3 - 2 * blend);
    const parked = parkedRef.current;
    if (parked && (fade < 1 || parked.style.opacity !== '0')) {
      const turn = p.angle - route.start.angle;
      parked.style.transform = `translate(${p.x - route.start.x}px, ${p.y - route.start.y}px) rotate(${turn}rad) scale(${1 - .08 * progressToRoad})`;
      parked.style.opacity = fade === 1 ? '0' : '1';
    }
    // Both photographic views share the same center, heading and apparent length at the blend.
    const settle = Math.max(0, Math.min(1, (len - route.handoffLength) / route.settleLength));
    const scale = 1 + (route.handoffScale - 1) * (1 - settle * settle * (3 - 2 * settle));
    van.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.angle}rad) scale(${scale})`;
    van.style.opacity = fade > 0 ? '1' : '0';
    van.style.filter = settle < 1 ? `brightness(${.86 + .14 * settle})` : '';
    // A short feathered edge in page coordinates exchanges the two views at the same pixels.
    // The wrappers stay still; only their vehicle children move.
    if (fade > 0 && fade < 1) {
      // Reveal the roof first so the outgoing windshield and nose stay together.
      const cut = p.y + (fade - .5) * route.photoLength * 1.4;
      const feather = route.photoLength * .12;
      const local = cut - route.yardTop;
      parked.parentElement.style.maskImage = `linear-gradient(transparent ${local - feather}px, black ${local + feather}px)`;
      van.parentElement.style.maskImage = `linear-gradient(black ${cut - feather}px, transparent ${cut + feather}px)`;
    } else if (van.parentElement.style.maskImage) {
      parked.parentElement.style.maskImage = '';
      van.parentElement.style.maskImage = '';
    }
    // Reduced motion keeps the two original parked van poses. Read the same
    // scroll-to-road coordinate for captions without animating the vehicle.
    const progress = state.current.reduce ? targetLength(rootRef.current, route, false) : len;
    const radius = Math.min(145, window.innerHeight * .2);
    const markers = pinsRef.current.children;
    let nearest = -1, gap = radius;
    for (let i = 0; i < markers.length; i++) {
      const separation = Math.abs(progress - Number(markers[i].dataset.distance));
      if (separation < gap) { nearest = i; gap = separation; }
    }
    for (let i = 0; i < markers.length; i++) {
      const popup = popupsRef.current.children[i];
      let strength = 0;
      if (i === nearest) {
        strength = state.current.reduce ? 1 : Math.min(1, (radius - gap) / (radius * .48));
        if (clearanceRef.current.popup !== popup) {
          clearanceRef.current = { popup, value: popupClearance(popup, i === markers.length - 1) };
        }
        strength *= clearanceRef.current.value;
      }
      markers[i].classList.toggle('is-near', strength > .5);
      if (strength || popup.hasAttribute('data-active')) {
        popup.toggleAttribute('data-active', strength > 0);
        popup.style.opacity = strength.toFixed(3);
        markers[i].style.setProperty('--sign-opacity', (1 - strength).toFixed(3));
      }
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
              <linearGradient id="sx-apron-transition" gradientUnits="userSpaceOnUse" x1="0" x2="0"
                y1={layout.apron.y} y2={layout.apron.y + layout.van * .65}>
                <stop stopColor="white" stopOpacity="0" /><stop offset="1" stopColor="white" />
              </linearGradient>
              <mask id="sx-road-start" maskUnits="userSpaceOnUse" x="0" y="0" width={w} height={h}>
                <rect width={w} height={h} fill="url(#sx-apron-transition)" />
              </mask>
            </defs>
            <g mask="url(#sx-road-start)">
              <path d={layout.route.d} className="sx-road-shadow" style={{ strokeWidth: layout.road + 14 }} />
              <path d={layout.route.d} className="sx-road-shoulder" style={{ strokeWidth: layout.road + 5 }} />
              <path d={layout.route.d} className="sx-road-body" style={{ strokeWidth: layout.road }} />
              {/* Two thin edge lines inset from the shoulder: a light stroke covered by a narrower asphalt stroke. */}
              <path d={layout.route.d} className="sx-road-lines" style={{ strokeWidth: layout.road - 9 }} />
              <path d={layout.route.d} className="sx-road-body" style={{ strokeWidth: layout.road - 13 }} />
              <path d={layout.route.d} className="sx-road-dash" />
            </g>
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
      <div className="sx-checkpoints" ref={popupsRef}>
        {layout?.pins.map(pin => {
          const stage = CHECKPOINTS[pin.label];
          const width = Math.min(224, Math.max(146, pin.space - 12));
          const left = Math.max(8, Math.min(layout.width - width - 8, pin.left ? pin.x - width - 14 : pin.x + 14));
          return <div key={pin.label} className="sx-checkpoint" style={{ width, left, top: pin.popupY }}>
            <strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d={stage.icon} /></svg>{pin.label}</strong>
            <ul>{stage.bullets.map(line => <li key={line}>{line}</li>)}</ul>
            {stage.thumbnail && width >= 212 && <img src={stage.thumbnail} alt="" width="38" height="38" loading="lazy" />}
          </div>;
        })}
      </div>
      <div className="sx-road-van-layer">
        <div className="sx-van" ref={vanRef} style={{ opacity: 0 }}>
          <div className="sx-van-inner" style={{ width: layout?.van || 92 }}>
            <VanTop width={layout?.van || 92} />
          </div>
        </div>
      </div>
    </div>
  );
}

function popupClearance(popup, arrival) {
  const layer = popup.parentElement.getBoundingClientRect();
  const top = layer.top + popup.offsetTop - popup.offsetHeight / 2;
  const left = layer.left + popup.offsetLeft;
  let bottom = top + popup.offsetHeight;
  for (const control of document.querySelectorAll('.sx-cookie-panel, .sx-helper-trigger, .sx-helper-welcome, .sx-helper-panel[open]')) {
    const box = control.getBoundingClientRect();
    if (left < box.right + 6 && left + popup.offsetWidth > box.left - 6 && top < box.bottom && bottom > box.top - 6) {
      bottom = box.top - 6;
    }
  }
  if (bottom < top + popup.offsetHeight) {
    // When support is open on a phone, use the nearest clear strip above it.
    // Account for foreground controls if this takes us beyond the road shoulder.
    const journey = popup.closest('.sx-journey');
    const controls = [...journey.querySelectorAll('button, input, select, textarea, a[href]')]
      .map(el => el.getBoundingClientRect())
      .filter(box => box.width && left < box.right + 4 && left + popup.offsetWidth > box.left - 4)
      .sort((a, b) => b.bottom - a.bottom);
    for (const box of controls) {
      if (bottom > box.top - 4 && bottom - popup.offsetHeight < box.bottom + 4) bottom = box.top - 4;
    }
  }
  const lift = Math.min(0, bottom - top - popup.offsetHeight);
  if (lift && (top + lift < 0 || -lift > window.innerHeight * .32)) return 0;
  popup.style.setProperty('--clearance', lift + 'px');
  return arrival ? Math.max(0, Math.min(1, top / 64)) : 1;
}

function targetLength(root, route, reducedMotion) {
  const scroll = -root.getBoundingClientRect().top;
  const vh = window.innerHeight;
  // Switch between two parked poses only while both stops are off screen.
  if (reducedMotion) return scroll > route.clockStart + vh * .15 ? route.length : 0;
  // Start at the photographed parking spot even on very tall screens. Reach the doorstep
  // with the photo around eye level, then stay parked as the reader continues.
  const early = Math.max(0, vh * .56 - route.clockStart) * Math.max(0, 1 - scroll / vh);
  let focus = scroll + vh * .56 - early;
  // Start rolling with the first scroll even when the photo sits below the viewport midpoint.
  if (vh * .56 < route.clockStart && focus < route.clockJoin) {
    const t = Math.max(0, scroll) / (route.clockJoin - vh * .56);
    focus = route.clockStart + (route.clockJoin - route.clockStart) * t;
  }
  if (focus < route.clockJoin) {
    const t = Math.max(0, (focus - route.clockStart) / (route.clockJoin - route.clockStart));
    return t * route.handoffLength;
  }
  if (focus < route.rejoinY) {
    const t = (focus - route.clockJoin) / (route.rejoinY - route.clockJoin);
    focus = route.joinY + t * (route.rejoinY - route.joinY);
  }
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
  const plate = relative(root.querySelector('.sx-plate-dock .sx-plate-inner'));
  const onPlate = (x, y) => ({ x: plate.x + x * plate.w / 1536, y: plate.y + y * plate.h / 864 });
  const start = relative(root.querySelector('[data-route="parked"]'));
  const apron = relative(root.querySelector('[data-route="apron"]'));
  const oldApron = onPlate(1536 * .257, 864 * .568);
  const end = relative(root.querySelector('[data-route="end"]'));
  const mobile = width < MOBILE;
  const van = Math.round(Math.max(48, Math.min(100, width * .078)));
  const road = Math.round(van * .57);
  const stages = [...root.querySelectorAll('[data-route-stage]')];
  const lane = { x: oldApron.x, y: oldApron.y + van * .95 };
  const controls = [start, onPlate(722, 405), apron, onPlate(747, 490),
    onPlate(675, 528), { x: lane.x, y: oldApron.y + van * .70 }, lane];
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
  const deliveryPopupY = mobile ? photo.y + photo.h + 34 : end.y + 62;
  const approachX = mobile ? end.x : Math.max(width * .12, end.x - width * .12);
  controls.push({ x: approachX, y: photo.y - 24 }, { x: approachX, y: end.y - Math.min(150, width * .18) }, end);
  const route = buildRoute(controls);
  route.joinY = apron.y + van * .18;
  route.handoffLength = lengthAtY(route, route.joinY);
  route.yardTop = plate.y;
  // Apparent length of the departing van cutout (12% larger than the 2026-12-13 fit).
  route.photoLength = plate.w * 185 / 1536;
  // Retain the approved scroll interval for the departure while registering it to this bay.
  route.clockStart = onPlate(0, 478).y - Math.max(6, Math.min(16, width * .0105));
  route.clockJoin = oldApron.y + van * .18;
  route.rejoinY = lane.y;
  route.handoffScale = route.photoLength * .92 / van;
  route.settleLength = van * 1.4;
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
      popupY: label === 'Delivery' ? deliveryPopupY : width < 1080 ? y : p.y + 24,
      y: p.y - side * Math.cos(p.angle) * offset + (label === 'Delivery' ? van * .42 : 0) };
  });
  return { key: width + '/' + height + route.d, width, height, route, pins, road, van, apron };
}
