import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const scrollStorage = 'se.navigation.positions';
const entry = location => location.key + ':' + location.pathname + location.search + location.hash;
export const pagePath = location => location.pathname.toLowerCase().replace(/\/+$/, '') || '/';

function readPositions() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(scrollStorage) || '[]');
    return new Map(stored.filter(([, xy]) => Array.isArray(xy) && xy.length === 2 && xy.every(Number.isFinite)));
  } catch { return new Map(); }
}

function hashTarget(hash) {
  try { return document.getElementById(decodeURIComponent(hash.slice(1))); }
  catch { return null; }
}

// The URL can move ahead while the outgoing DOM stays mounted and readable.
export function usePageTransition(page) {
  const requested = useLocation();
  const action = useNavigationType();
  const [shown, setShown] = useState(requested);
  const displayed = useRef(requested);
  const arrived = useRef(null);
  const [positions] = useState(readPositions);
  const animation = useRef(null);
  const exiting = useRef(null);
  const restore = useRef(null);

  useLayoutEffect(() => {
    const previous = displayed.current;
    if (!page || requested === previous) return;
    let cancelled = false;
    let exit;
    function commit() {
      if (cancelled) return;
      positions.set(entry(previous), [scrollX, scrollY]);
      restore.current = action === 'POP' ? positions.get(entry(requested)) : null;
      displayed.current = requested;
      setShown(requested);
    }
    async function changePage() {
      try {
        await page.load();
        if (cancelled) return;
        const main = document.getElementById('main');
        if (main?.animate && !reduced()) {
          const opacity = getComputedStyle(main).opacity;
          animation.current?.cancel();
          exit = main.animate([{ opacity }, { opacity: 0.04 }], {
            duration: 220, easing: 'ease-in-out', fill: 'forwards',
          });
          exiting.current = exit;
          await exit.finished;
        }
      } catch {
        // A cancelled exit has a newer destination. A failed import is handled
        // by the route error boundary, with the shared navigation still usable.
      }
      commit();
    }
    if (pagePath(previous) === pagePath(requested)) commit();
    else changePage();
    return () => { cancelled = true; exit?.cancel(); };
  }, [requested, page, action, positions]);

  const onReady = useCallback(location => {
    if (arrived.current === location) return;
    const previous = arrived.current;
    arrived.current = location;
    const main = document.getElementById('main');
    if (!main) return;
    exiting.current?.cancel();
    exiting.current = null;
    const changedPage = previous && pagePath(previous) !== pagePath(location);
    const target = location.hash && hashTarget(location.hash);
    const visit = performance.getEntriesByType('navigation')[0]?.type;
    const saved = previous ? restore.current : visit !== 'navigate' && positions.get(entry(location));

    if (saved) window.scrollTo({ left: saved[0], top: saved[1], behavior: 'instant' });
    else if (target) target.scrollIntoView({ behavior: previous && !changedPage && !reduced() ? 'smooth' : 'instant' });
    else if (previous) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    // The entrance already reveals this viewport. Keep lower sections on
    // their usual scroll observer without staggering the destination heading.
    if (changedPage) {
      const visible = [...main.querySelectorAll('.scroll-animate:not(.visible)')].filter(node => {
        const box = node.getBoundingClientRect();
        return box.top < innerHeight && box.bottom > 0;
      });
      visible.forEach(node => { node.style.transition = 'none'; node.classList.add('visible'); });
    }

    if (previous && !document.activeElement?.closest('.sx-helper, .sx-cookie-panel')) {
      const focus = target || main;
      if (focus.tabIndex < 0 && !focus.hasAttribute('tabindex')) focus.setAttribute('tabindex', '-1');
      focus.focus({ preventScroll: true });
    }

    if (changedPage && main.animate && !reduced()) {
      animation.current?.cancel();
      animation.current = main.animate([{ opacity: 0.04 }, { opacity: 1 }], {
        duration: 340, easing: 'ease-out',
      });
    }
  }, [positions]);

  useLayoutEffect(() => {
    const saveOnLeave = () => {
      positions.set(entry(displayed.current), [scrollX, scrollY]);
      try { sessionStorage.setItem(scrollStorage, JSON.stringify([...positions].slice(-100))); }
      catch { /* In-memory Back/Forward restoration still works. */ }
    };
    window.addEventListener('pagehide', saveOnLeave);
    return () => { window.removeEventListener('pagehide', saveOnLeave); animation.current?.cancel(); };
  }, [positions]);

  return { shown, onReady };
}
