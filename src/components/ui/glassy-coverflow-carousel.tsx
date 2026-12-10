"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import './glassy-coverflow-carousel.css';

export interface GlassyCarouselItem {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  image: string;
}

export interface GlassyCarouselProps {
  items: GlassyCarouselItem[];
  label: string;
  initialIndex?: number;
  autoPlay?: boolean;
  interval?: number;
}

const wrap = (index: number, count: number) => ((index % count) + count) % count;

export default function GlassyCarousel({ items, label, initialIndex = 0, autoPlay = false, interval = 6000 }: GlassyCarouselProps) {
  const [position, setPosition] = useState(initialIndex);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [drag, setDrag] = useState(0);
  const [pressed, setPressed] = useState(false);
  const [preview, setPreview] = useState<GlassyCarouselItem | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const activeCard = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const focusNext = useRef(false);
  const gesture = useRef<{ id: number; x: number; y: number; step: number; horizontal: boolean } | null>(null);
  const suppressClick = useRef(0);
  const titleId = useId();
  const count = items.length;
  const active = count ? wrap(position, count) : 0;
  const rotating = autoPlay && count > 1 && visible && motion && !pressed && !hover && !focus && !preview;

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const preference = () => setMotion(!media.matches);
    preference();
    media.addEventListener('change', preference);
    let inView = false;
    const visibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', preference);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [count]);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(() => setPosition(p => p + 1), Math.max(2500, interval));
    return () => window.clearTimeout(timer);
  }, [position, rotating, interval]);

  useEffect(() => {
    if (focusNext.current) {
      activeCard.current?.focus({ preventScroll: true });
      focusNext.current = false;
    }
  }, [position]);

  useEffect(() => {
    if (preview && !dialog.current?.open) dialog.current?.showModal();
  }, [preview]);

  function selectItem(index: number) {
    const forward = wrap(index - active, count);
    setPosition(position + (forward > count / 2 ? forward - count : forward));
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || count < 2) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY,
      step: (activeCard.current?.offsetWidth || 300) * .78, horizontal: false };
    setPressed(true);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    const dx = event.clientX - g.x;
    const dy = event.clientY - g.y;
    if (!g.horizontal) {
      if (Math.abs(dy) > 10 && Math.abs(dx) < Math.abs(dy)) { finish(event, true); return; }
      if (Math.abs(dx) <= 8) return;
      g.horizontal = true;
      event.currentTarget.setPointerCapture(g.id);
    }
    setDrag(Math.max(-1, Math.min(1, dx / g.step)));
  }

  function finish(event: PointerEvent<HTMLDivElement>, cancel = false) {
    const g = gesture.current;
    if (!g || g.id !== event.pointerId) return;
    gesture.current = null;
    if (g.horizontal) {
      suppressClick.current = performance.now() + 300;
      const dx = event.clientX - g.x;
      if (!cancel && Math.abs(dx) > Math.min(55, g.step * .2)) setPosition(p => p - Math.sign(dx));
    }
    if (event.currentTarget.hasPointerCapture(g.id)) event.currentTarget.releasePointerCapture(g.id);
    setDrag(0);
    setPressed(false);
  }

  if (!count) return null;
  const before = Math.min(2, Math.floor((count - 1) / 2));
  const after = Math.min(2, Math.ceil((count - 1) / 2));
  // Absolute slots keep their DOM identity when the last vehicle slides into the first.
  const slots = count === 1 ? [position] : Array.from({ length: before + after + 3 }, (_, i) => position + i - before - 1);

  return <div ref={root} className="gc-shell" role="region" aria-label={label} aria-roledescription="carousel"
    onPointerEnter={e => setHover(e.pointerType === 'mouse')} onPointerLeave={() => setHover(false)}
    onFocusCapture={e => setFocus(e.target.matches(':focus-visible'))}
    onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }}
    onKeyDown={e => {
      if (preview || e.altKey || e.ctrlKey || e.metaKey) return;
      const destinations: Record<string, number> = { ArrowLeft: position - 1, ArrowRight: position + 1, Home: position - active, End: position - active + count - 1 };
      if (!(e.key in destinations)) return;
      e.preventDefault();
      setFocus(true);
      const next = destinations[e.key];
      focusNext.current = e.target === activeCard.current && next !== position;
      setPosition(next);
    }}>
    <div className="gc-stage" data-dragging={drag !== 0 || undefined} onPointerDown={start} onPointerMove={move}
      onPointerUp={e => finish(e)} onPointerCancel={e => finish(e, true)} onLostPointerCapture={e => { if (e.target === e.currentTarget) finish(e, true); }}
      onPointerLeave={e => { if (!gesture.current?.horizontal) finish(e, true); }}>
      {slots.map(slot => {
        const offset = slot - position;
        const distance = offset + drag;
        const depth = Math.min(3, Math.abs(distance));
        const item = items[wrap(slot, count)];
        const selected = offset === 0;
        const offstage = offset < -before || offset > after;
        return <button key={slot} type="button" ref={selected ? activeCard : undefined}
          className="gc-card" data-active={selected || undefined} tabIndex={selected ? 0 : -1}
          aria-hidden={offstage || undefined} aria-haspopup={selected ? 'dialog' : undefined}
          aria-label={selected ? `Preview ${item.title}. ${item.subtitle}. ${item.description ?? ''}` : `Select ${item.title}`}
          style={{ transform: `translate3d(${distance * 78}%,0,${-depth * 105}px) rotateY(${-Math.max(-42, Math.min(42, distance * 30))}deg) scale(${1 - depth * .08})`,
            opacity: offstage ? 0 : 1 - .18 * depth, zIndex: 10 - Math.abs(offset), pointerEvents: offstage ? 'none' : undefined } as CSSProperties}
          onClick={() => {
            if (performance.now() < suppressClick.current) return;
            if (selected) setPreview(item);
            else setPosition(slot);
          }}>
          <span className="gc-poster"><img src={item.image} alt="" loading="lazy" draggable={false} /></span>
          <span className="gc-caption"><strong>{item.title}</strong><span>{item.subtitle}</span><span>{item.description}</span></span>
          <span className="gc-expand" aria-hidden="true"><Maximize2 size={15} /></span>
        </button>;
      })}
    </div>
    {count > 1 && <div className="gc-dock" role="group" aria-label="Choose a vehicle">
      <button type="button" aria-label="Previous vehicle" onClick={() => setPosition(p => p - 1)}><ChevronLeft size={19} /></button>
      {items.map((item, i) => <button className="gc-dot" key={item.id} type="button" aria-label={'Show ' + item.title}
        aria-current={active === i || undefined} onClick={() => selectItem(i)} />)}
      <button type="button" aria-label="Next vehicle" onClick={() => setPosition(p => p + 1)}><ChevronRight size={19} /></button>
    </div>}
    <span className="sx-sr" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">{items[active].title}, {active + 1} of {count}</span>
    <dialog ref={dialog} className="gc-preview" aria-labelledby={titleId}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onClose={() => { setPreview(null); activeCard.current?.focus({ preventScroll: true }); }}>
      {preview && <div className="gc-preview-panel">
        <button type="button" className="gc-close" aria-label="Close vehicle preview" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <img src={preview.image} alt={preview.title} />
        <h2 id={titleId}>{preview.title}</h2><p>{preview.subtitle}</p><p>{preview.description}</p>
      </div>}
    </dialog>
  </div>;
}
