import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, FileCheck, Handshake, MapPin, Receipt, Truck, Wallet } from 'lucide-react';
import './carrier-benefits.css';

const benefits = [
  { title: 'Direct shipper and customer access', Icon: Handshake },
  { title: 'Load support from pickup to delivery', Icon: Truck },
  { title: 'GPS tracking and status updates', Icon: MapPin },
  { title: 'Paperwork review', Icon: FileCheck },
  { title: 'Billing and collections', Icon: Receipt },
  { title: 'Payment processing and support if a payment issue comes up', Icon: Wallet },
];

export default function CarrierBenefits() {
  const root = useRef(null);
  const wheel = useRef(null);
  const inView = useInView(root);
  const reduceMotion = useReducedMotion();
  const [turn, setTurn] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const count = benefits.length;
  const current = ((turn % count) + count) % count;
  const running = inView && pageVisible && !reduceMotion && !hovered && !focused;

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    const element = wheel.current;
    // The prism's radius depends on the tallest benefit, including when text wraps.
    const observer = new ResizeObserver(([entry]) => {
      const depth = entry.contentRect.height / (2 * Math.tan(Math.PI / count));
      element.style.setProperty('--benefit-depth', depth + 'px');
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [count]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setTurn(t => t + 1), 5000);
    return () => window.clearTimeout(timer);
  }, [running, turn]);

  function choose(index) {
    const distance = (index - current + count) % count;
    setTurn(turn + (distance > count / 2 ? distance - count : distance));
  }

  return <div ref={root} className="se-benefits" role="region" aria-roledescription="carousel" aria-label="Carrier benefits"
    onPointerEnter={e => setHovered(e.pointerType === 'mouse')} onPointerLeave={() => setHovered(false)}
    onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
    onKeyDown={e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setTurn(t => t + (e.key === 'ArrowRight' ? 1 : -1));
      }
    }}>
    <div className="se-benefits-window">
      <div ref={wheel} className="se-benefits-wheel" style={{ '--turn-angle': (turn * 360 / count) + 'deg' }}>
        {benefits.map(({ title, Icon }, i) => <div key={title} className="se-benefit-face"
          data-current={i === current || undefined} aria-hidden={i !== current}
          style={{ '--face-angle': (-i * 360 / count) + 'deg' }}>
          <span className="se-benefit-icon"><Icon size={28} aria-hidden="true" /></span>
          <strong>{title}</strong>
        </div>)}
      </div>
    </div>
    <div className="se-benefits-nav" role="group" aria-label="Choose a benefit">
      <button type="button" aria-label="Previous benefit" onClick={() => setTurn(t => t - 1)}><ChevronLeft size={18} /></button>
      {benefits.map(({ title }, i) => <button key={title} type="button" className="se-benefit-dot"
        aria-label={title} aria-current={i === current || undefined} onClick={() => choose(i)} />)}
      <button type="button" aria-label="Next benefit" onClick={() => setTurn(t => t + 1)}><ChevronRight size={18} /></button>
    </div>
    <span className="sx-sr" aria-live={running ? 'off' : 'polite'} aria-atomic="true">{benefits[current].title}</span>
  </div>;
}
