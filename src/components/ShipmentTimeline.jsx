import { useEffect, useRef } from 'react';

const icons = [
  'M4 5h12v5 M4 5v14h9 M7 9h5 M7 13h3 M14 15h7 m-3-3 3 3-3 3',
  'M3 5h7v14H3z M14 5h7v14h-7z M5 9h3 M16 9h3 M5 13h3 M16 13h3',
  'M4 5h16v14H4z M4 9h16 M10 14l2 2 4-4',
  'M2 6h12v10H2z M14 9h4l4 4v3h-8 M6 16a2 2 0 1 0 .01 0 M17 16a2 2 0 1 0 .01 0',
  'M5 3h9l5 5v13H5z M14 3v6h5 M8 14l3 3 5-5',
];

export default function ShipmentTimeline({ steps }) {
  const list = useRef(null);
  useEffect(() => {
    const el = list.current;
    const nodes = [...el.children];
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    function paint() {
      frame = 0;
      const box = el.getBoundingClientRect();
      const horizontal = nodes[0].offsetTop === nodes[1].offsetTop;
      const readingLine = window.innerHeight * .53;
      const verticalPositions = horizontal ? [] : nodes.map(node => node.offsetTop + 20);
      const progress = (window.innerHeight * .75 - box.top) / (box.height + window.innerHeight * .15);
      let current = 0;
      nodes.forEach((node, i) => {
        let fraction = horizontal ? progress * (nodes.length - 1) - i :
          (readingLine - box.top - verticalPositions[i]) / ((verticalPositions[i + 1] ?? box.height) - verticalPositions[i]);
        if (motion.matches) fraction = 1;
        if (fraction >= 0) current = i;
        node.style.setProperty('--segment-fill', Math.max(0, Math.min(1, fraction)));
        node.toggleAttribute('data-reached', fraction >= 0 || i === 0);
      });
      nodes.forEach((node, i) => node.toggleAttribute('data-current', !motion.matches && i === current));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    paint();
    const resize = new ResizeObserver(schedule);
    resize.observe(el);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [steps]);
  return <ol className="sx-shipment-timeline" ref={list}>
    {steps.map((step, i) => <li key={step.title}>
      <span className="sx-timeline-node" aria-hidden="true">{i + 1}</span>
      <div className="sx-timeline-card">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[i]} /></svg>
        <h3>{step.title}</h3><p>{step.body}</p>
      </div>
    </li>)}
  </ol>;
}
