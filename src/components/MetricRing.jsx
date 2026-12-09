import { useEffect, useRef } from 'react';

const revealed = new Set();

export default function MetricRing({ id, value, qualifier, compact = false, decorative = false }) {
  const ring = useRef(null);
  const percent = /^(\d+(?:\.\d+)?)%$/.exec(value);
  // A closed decorative outline has no scale. Only literal percentages get
  // a track and a proportional arc, including an empty arc for a zero fee.
  const offset = percent ? 100 - Number(percent[1]) : 0;

  useEffect(() => {
    const el = ring.current;
    if (revealed.has(id) || !window.IntersectionObserver) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let observer;
    function finish() {
      revealed.add(id);
      el.dataset.draw = 'done';
      observer?.disconnect();
    }
    function preferenceChanged() { if (motion.matches) finish(); }
    if (motion.matches) { finish(); return; }
    el.dataset.draw = 'waiting';
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) finish();
    }, { threshold: 0.12 });
    observer.observe(el.closest('.card, .pricing-tier, .stat-item, .equipment-img-card') || el);
    motion.addEventListener('change', preferenceChanged);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', preferenceChanged);
    };
  }, [id]);

  return <span ref={ring} className={'sx-metric-ring' + (compact ? ' is-compact' : '')}
    aria-hidden={decorative || undefined} style={{ '--ring-offset': offset }}>
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {percent && <circle className="sx-ring-track" cx="50" cy="50" r="45" />}
      <circle className="sx-ring-stroke" cx="50" cy="50" r="45" pathLength="100"
        strokeWidth={percent ? 5 : 1.8} transform="rotate(-90 50 50)" />
    </svg>
    <span className="sx-ring-value">{qualifier && <small>{qualifier} </small>}{value}</span>
  </span>;
}
