import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SIGN_IN_URL } from '../home/links.js';
import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';
import dims from './header-dims.json';
import './site-header.css';

// One floating glass header for every public page:
//   van | Home Shippers Carriers | logo (exact centre) | Services About Web App Login | pallet
// Below the desktop breakpoint the page links, Check Route & Availability and Web App Login move into
// a menu panel. On the homepage "Check Route & Availability" is an in-page anchor; elsewhere /#quote.
const LEFT = [
  { to: '/', label: 'Home', end: true },
  { to: '/shippers', label: 'Shippers' },
  { to: '/carriers', label: 'Carriers' },
];
const RIGHT = [
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const btnRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); btnRef.current?.focus(); }
    };
    const onDown = e => { if (!rootRef.current?.contains(e.target)) setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open]);
  // Leaving the compact layout closes the panel.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1080px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);
  const item = p => (
    <li key={p.label}>
      <NavLink to={p.to} end={p.end} onClick={close} className="sx-hdr-link">{p.label}</NavLink>
    </li>
  );
  const login = <LiquidMetalButton href={SIGN_IN_URL} label="Web App Login" onClick={close} />;
  const quote = onHome
    ? <a className="sx-btn sx-btn-primary" href="#quote" onClick={close}>Check Route & Availability</a>
    : <Link className="sx-btn sx-btn-primary" to="/#quote" onClick={close}>Check Route & Availability</Link>;

  return (
    <header className="sx-header" ref={rootRef}>
      <div className="sx-hdr">
        <span className="sx-hdr-glass" aria-hidden="true" />
        <img className="sx-hdr-van" src="/assets/header/van.webp" width={dims.van.width} height={dims.van.height} alt="" aria-hidden="true" decoding="async" />
        <nav className="sx-hdr-grid" aria-label="Main">
          <ul className="sx-hdr-links is-left">{LEFT.map(item)}</ul>
          <Link to="/" className="sx-hdr-logo" aria-label="Smart Expedite home" onClick={close}>
            <img src="/assets/header/logo.webp" width={dims.logo.width} height={dims.logo.height} alt="" fetchPriority="high" />
          </Link>
          <div className="sx-hdr-end">
            <ul className="sx-hdr-links is-right">{RIGHT.map(item)}<li>{login}</li></ul>
            <button
              ref={btnRef}
              type="button"
              className="sx-hdr-menu-btn"
              aria-expanded={open}
              aria-controls="sx-hdr-menu"
              onClick={() => setOpen(o => !o)}
            >
              <span className="sx-sr">{open ? 'Close menu' : 'Open menu'}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 8h16M4 16h16'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
              </svg>
            </button>
          </div>
        </nav>
        <img className="sx-hdr-pallet" src="/assets/header/pallet.webp" width={dims.pallet.width} height={dims.pallet.height} alt="" aria-hidden="true" decoding="async" />
      </div>
      <div id="sx-hdr-menu" className="sx-hdr-panel" hidden={!open}>
        <nav aria-label="Menu">
          <ul className="sx-hdr-panel-links">{[...LEFT, ...RIGHT].map(item)}</ul>
        </nav>
        <div className="sx-hdr-panel-actions">
          {quote}
          {login}
        </div>
      </div>
    </header>
  );
}
