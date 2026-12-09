import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useInRouterContext } from 'react-router-dom';
import { CONSENT_KEY, readPreference, savePreference } from './preferences.js';
import { applyMeasurement } from './measurement.js';
import './cookie-consent.css';

const OPEN_SETTINGS = 'smartexpedite:cookie-settings';

export function CookieSettingsButton() {
  return <button className="sx-cookie-settings" type="button" aria-controls="cookie-choices"
    onClick={e => window.dispatchEvent(new CustomEvent(OPEN_SETTINGS, { detail: e.currentTarget }))}>
    Cookie Settings
  </button>;
}

export default function CookieConsent() {
  const [phase, setPhase] = useState('hidden');
  const [preference, setPreference] = useState(null);
  const panel = useRef(null);
  const heading = useRef(null);
  const opener = useRef(null);
  const inRouter = useInRouterContext();

  useEffect(() => {
    function sync() {
      const saved = readPreference();
      applyMeasurement(saved?.adMeasurement === true);
      setPreference(saved);
      setPhase(saved ? 'hidden' : 'open');
    }
    function storageChanged(event) {
      if (event.key === CONSENT_KEY || event.key === null) sync();
    }
    function restored(event) { if (event.persisted) sync(); }
    function openSettings(event) {
      opener.current = event.detail;
      setPhase('open');
      heading.current?.focus({ preventScroll: true });
    }
    sync();
    window.addEventListener('storage', storageChanged);
    window.addEventListener('pageshow', restored);
    window.addEventListener(OPEN_SETTINGS, openSettings);
    return () => {
      window.removeEventListener('storage', storageChanged);
      window.removeEventListener('pageshow', restored);
      window.removeEventListener(OPEN_SETTINGS, openSettings);
    };
  }, []);

  const visible = phase !== 'hidden';
  useLayoutEffect(() => {
    if (!visible) return;
    const el = panel.current;
    const update = () => document.documentElement.style.setProperty('--cookie-height', el.offsetHeight + 'px');
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty('--cookie-height');
    };
  }, [visible]);

  useEffect(() => {
    if (phase === 'open' && opener.current) heading.current?.focus({ preventScroll: true });
    if (phase !== 'closing') return;
    const timer = setTimeout(() => setPhase('hidden'), 200);
    return () => clearTimeout(timer);
  }, [phase]);

  function close() {
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
    setPhase(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'hidden' : 'closing');
  }

  function choose(allowAds) {
    const saved = savePreference(allowAds);
    applyMeasurement(allowAds);
    setPreference(saved);
    close();
  }

  if (!visible) return null;
  return <section ref={panel} className="sx-cookie-panel" data-phase={phase} inert={phase === 'closing'}
    id="cookie-choices" aria-labelledby="cookie-title"
    onKeyDown={e => { if (e.key === 'Escape' && preference) close(); }}>
    <div className="sx-cookie-copy">
      <h2 id="cookie-title" tabIndex={-1} ref={heading}>Cookie preferences</h2>
      <p>We use browser storage to remember your preferences. With your permission, Google Ads uses cookies to measure visits from ads.{' '}
        {inRouter ? <Link to="/privacy">Privacy Policy</Link> : <a href="/privacy">Privacy Policy</a>}
      </p>
      {preference && phase === 'open' && <p className="sx-cookie-current">
        Ad measurement is {preference.adMeasurement ? 'on' : 'off'}.
      </p>}
    </div>
    <div className="sx-cookie-actions">
      <button type="button" onClick={() => choose(true)}>Accept all</button>
      <button type="button" onClick={() => choose(false)}>Necessary only</button>
    </div>
    {preference && phase === 'open' &&
      <button type="button" className="sx-cookie-close" aria-label="Close cookie settings" onClick={close}>×</button>}
  </section>;
}
