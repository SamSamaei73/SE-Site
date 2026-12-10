import { useEffect } from 'react';

// Observe presentation elements only. The road measures their stationary parents.
const targets = [
  '.sx-quote-stage', '.sx-ai-note', '.sx-pricing-copy', '.sx-breakdown',
  '.sx-panel > .sx-eyebrow', '.sx-panel > h2', '.sx-panel > .sx-sec-lede',
  '.sx-ops-list > li', '.sx-equipment .sx-sec-head', '.sx-service-grid > li',
  '.sx-custody-steps > li', '.sx-industries-inner',
  '.sx-apps .sx-phone', '.sx-apps .sx-store-pair', '.sx-close > .sx-wrap',
].join(',');

export function useHomeReveals(mainRef) {
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const elements = mainRef.current.querySelectorAll(targets);
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        target.dataset.homeReveal = isIntersecting ? 'visible'
          : boundingClientRect.bottom < window.innerHeight / 2 ? 'above' : 'below';
      }
    }, { rootMargin: '-30px 0px' });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [mainRef]);
}
