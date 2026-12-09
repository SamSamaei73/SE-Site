import { useEffect, useRef, useState } from 'react';
import './vehicle-carousel.css';

const wrap = (value, count) => (value % count + count) % count;

function ControlIcon({ type }) {
  const paths = { prev: 'm14 6-6 6 6 6', next: 'm10 6 6 6-6 6' };
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[type]} /></svg>;
}

export default function VehicleCarousel({ vehicles }) {
  const count = vehicles.length;
  const root = useRef(null);
  const stage = useRef(null);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const [index, setIndex] = useState(0);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const rotating = motionAllowed && visible && !hovered && !focused && !interacting;

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setMotionAllowed(!motion.matches);
    preference();
    motion.addEventListener('change', preference);
    let inView = false;
    const visibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    });
    observer.observe(root.current);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = setTimeout(() => setIndex(i => wrap(i + 1, count)), 5000);
    return () => clearTimeout(timer);
  }, [rotating, index, count]);

  function select(next) {
    setIndex(wrap(next, count));
  }
  function keyboard(e) {
    setFocused(true);
    const destinations = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1 };
    if (!(e.key in destinations) || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    select(destinations[e.key]);
  }

  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    suppressClick.current = false;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, dragging: false };
    setInteracting(true);
  }
  function move(e) {
    const g = gesture.current;
    if (g?.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    if (!g.dragging) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - g.y)) return;
      g.dragging = true;
      stage.current.setPointerCapture(e.pointerId);
      stage.current.classList.add('is-dragging');
    }
    const limit = stage.current.clientWidth * .38;
    stage.current.style.setProperty('--drag', Math.max(-limit, Math.min(limit, dx)) + 'px');
  }
  function finish(e) {
    const g = gesture.current;
    if (g?.id !== e.pointerId) return;
    gesture.current = null;
    setInteracting(false);
    stage.current.classList.remove('is-dragging');
    stage.current.style.removeProperty('--drag');
    if (!g.dragging) return;
    suppressClick.current = true;
    const dx = e.clientX - g.x;
    if (e.type === 'pointerup' && Math.abs(dx) > Math.min(50, stage.current.clientWidth * .12)) select(index - Math.sign(dx));
  }

  return <div className="sx-vehicles" ref={root} role="region" aria-roledescription="carousel" aria-labelledby="equipment-title"
    onKeyDown={keyboard} onPointerDownCapture={() => setFocused(false)}
    onFocus={e => setFocused(e.target.matches(':focus-visible'))} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
    onPointerEnter={e => setHovered(e.pointerType === 'mouse')} onPointerLeave={() => setHovered(false)}>
    <div className="sx-vehicle-stage" ref={stage} onPointerDown={start} onPointerMove={move}
      onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={e => { if (e.target === stage.current) finish(e); }}
      onPointerLeave={e => { if (!gesture.current?.dragging) finish(e); }}
      onClickCapture={e => { if (suppressClick.current) { e.stopPropagation(); suppressClick.current = false; } }}>
      {vehicles.map((v, i) => {
        // The opposite card wraps offscreen; both neighbors always move one slot.
        const half = Math.floor(count / 2);
        const offset = wrap(i - index + half, count) - half;
        const neighbor = Math.abs(offset) === 1;
        return <article key={v.id} className="sx-vehicle-slide" data-position={offset}
          aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} aria-hidden={offset !== 0}
          style={{ '--offset': offset }}>
          <div className="sx-vehicle-photo"><img src={'/assets/home/equipment/quote/' + v.id + '.webp'}
            alt="" draggable="false" loading="lazy" decoding="async" /></div>
          <div className="sx-vehicle-spec"><h3>{v.title}</h3><p>{v.floor}</p><p>{v.payload}</p></div>
          {neighbor && <button className="sx-vehicle-pick" type="button" tabIndex={-1}
            aria-label={'Show ' + v.title} onClick={() => select(i)} />}
        </article>;
      })}
    </div>
    <div className="sx-vehicle-controls">
      <button type="button" className="sx-vehicle-control" aria-label="Previous vehicle" onClick={() => select(index - 1)}><ControlIcon type="prev" /></button>
      <div className="sx-vehicle-dots" role="group" aria-label="Choose a vehicle">
        {vehicles.map((v, i) => <button key={v.id} type="button" aria-label={'Show ' + v.title}
          aria-current={index === i ? 'true' : undefined} onClick={() => select(i)} />)}
      </div>
      <button type="button" className="sx-vehicle-control" aria-label="Next vehicle" onClick={() => select(index + 1)}><ControlIcon type="next" /></button>
    </div>
    <span className="sx-sr" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">{vehicles[index].title}, {index + 1} of {count}</span>
  </div>;
}
