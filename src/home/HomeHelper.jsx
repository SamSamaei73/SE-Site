import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getContactChallenge, sendContactMessage } from '../hooks/contactService.js';
import { CARRIER_REGISTER_URL, SHIPPER_REGISTER_URL, SIGN_IN_URL, WEB_APP_URL } from './links.js';
import './home-helper.css';

function useHelperPosition(root, button, open, menu) {
  const { pathname } = useLocation();
  useEffect(() => {
    const host = root.current;
    if (open) { host.style.setProperty('--lift', '0px'); return; }
    let frame = 0;
    function position() {
      frame = 0;
      const box = button.current.getBoundingClientRect();
      const base = window.innerHeight - parseFloat(getComputedStyle(host).bottom);
      const controls = document.querySelectorAll('#quote :is(a,button,input,select,textarea,.leaflet-control), .sx-footer :is(a,button), .sx-hero-actions a');
      const obstacles = Array.from(controls, el => el.getBoundingClientRect())
        .filter(r => r.width && r.right > box.left - 5 && r.left < box.right + 5 && r.top < base && r.bottom > 0)
        .sort((a, b) => b.bottom - a.bottom);
      let bottom = base;
      for (const r of obstacles) {
        if (r.bottom > bottom - box.height - 5 && r.top < bottom + 5) bottom = r.top - 7;
      }
      const bubble = host.querySelector('.sx-helper-welcome');
      const reserved = bubble ? Math.min(bubble.scrollHeight + 16, window.innerHeight * .65) : 0;
      host.style.setProperty('--lift', Math.max(0, Math.min(base - bottom, base - box.height - reserved - 8)) + 'px');
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(position); };
    const observer = new ResizeObserver(schedule);
    for (const el of document.querySelectorAll('#quote,.sx-footer')) observer.observe(el);
    const changes = new MutationObserver(schedule);
    changes.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
    const quote = document.getElementById('quote');
    if (quote) changes.observe(quote, { childList: true, subtree: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      changes.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [root, button, open, menu, pathname]);
}

function useEyes(button) {
  useEffect(() => {
    const eye = button.current;
    const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x, y;
    function reset() {
      cancelAnimationFrame(frame); frame = 0;
      eye.style.removeProperty('--eye-x'); eye.style.removeProperty('--eye-y');
    }
    function follow() {
      frame = 0;
      const box = eye.getBoundingClientRect();
      const dx = x - box.left - box.width / 2, dy = y - box.top - box.height / 2;
      const scale = 2.8 / Math.max(75, Math.hypot(dx, dy));
      eye.style.setProperty('--eye-x', dx * scale + 'px');
      eye.style.setProperty('--eye-y', dy * scale + 'px');
    }
    function move(e) {
      if (!allowed.matches || e.pointerType !== 'mouse') return reset();
      x = e.clientX; y = e.clientY;
      if (!frame) frame = requestAnimationFrame(follow);
    }
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    allowed.addEventListener('change', reset);
    return () => { reset(); document.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', reset); allowed.removeEventListener('change', reset); };
  }, [button]);
}

export default function HomeHelper() {
  const root = useRef(null);
  const button = useRef(null);
  const dialog = useRef(null);
  const title = useRef(null);
  const pending = useRef(false);
  const opener = useRef(null);
  const [inquiry, setInquiry] = useState(null);
  const welcomeTimer = useRef(null);
  const menuTitle = useRef(null);
  const focusMenu = useRef(false);
  const [menu, setMenu] = useState(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [challenge, setChallenge] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  useHelperPosition(root, button, open, menu);
  useEyes(button);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    setChallenge(null);
    getContactChallenge(controller.signal).then(
      data => { if (!controller.signal.aborted) setChallenge(data); },
      () => { if (!controller.signal.aborted) setChallenge({ failed: true }); },
    );
    return () => controller.abort();
  }, [open, attempt]);

  useEffect(() => {
    welcomeTimer.current = setTimeout(() => setMenu('welcome'), 1000);
    return () => clearTimeout(welcomeTimer.current);
  }, []);

  useEffect(() => {
    if (!menu) return;
    if (focusMenu.current) {
      menuTitle.current?.focus({ preventScroll: true });
      focusMenu.current = false;
    }
    function escape(e) {
      if (e.key !== 'Escape' || (!root.current.contains(document.activeElement) && document.activeElement !== document.body)) return;
      clearTimeout(welcomeTimer.current);
      setMenu(null);
      if (root.current.contains(document.activeElement)) button.current.focus({ preventScroll: true });
    }
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('keydown', escape);
    };
  }, [menu]);

  useEffect(() => {
    function openInquiry(event) {
      if (pending.current) return;
      opener.current = document.activeElement;
      setInquiry(event.detail);
      setStatus('');
      const role = dialog.current.querySelector('[name=role]');
      role.value = 'Shipper';
      show();
    }
    window.addEventListener('se:open-inquiry', openInquiry);
    return () => window.removeEventListener('se:open-inquiry', openInquiry);
  }, []);

  function choose(screen) {
    clearTimeout(welcomeTimer.current);
    focusMenu.current = true;
    setMenu(screen);
  }

  function dismiss() {
    clearTimeout(welcomeTimer.current);
    setMenu(null);
    button.current.focus({ preventScroll: true });
  }

  function show() {
    clearTimeout(welcomeTimer.current);
    setMenu(null);
    if (!dialog.current.open) dialog.current.show();
    setOpen(true);
    title.current.focus({ preventScroll: true });
  }
  function closed() {
    setOpen(false);
    const target = opener.current?.isConnected ? opener.current : button.current;
    opener.current = null;
    target.focus({ preventScroll: true });
  }
  async function submit(e) {
    e.preventDefault();
    if (pending.current || !challenge?.token) return;
    const form = e.currentTarget;
    pending.current = true;
    setStatus('sending'); setError('');
    try {
      await sendContactMessage(form, inquiry?.topic);
      setInquiry(null);
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError(err instanceof TypeError ? 'Connection interrupted. Check your connection and try again.' : err.message);
      setStatus('');
    } finally {
      pending.current = false;
      setChallenge(null);
      setAttempt(n => n + 1);
    }
  }

  return <div ref={root} className="sx-helper">
    <button ref={button} type="button" className="sx-helper-trigger" aria-label="Contact Smart Expedite support"
      title="Contact support" aria-expanded={Boolean(menu) || open} aria-controls={menu ? id + '-menu' : open ? id : undefined}
      onClick={() => open ? dialog.current.close() : menu ? dismiss() : choose('welcome')}>
      <span className="sx-helper-orb" aria-hidden="true">
        <span className="sx-helper-eye"><i /></span><span className="sx-helper-eye"><i /></span>
        <span className="sx-headset-band" /><span className="sx-headset-cup is-left" />
        <span className="sx-headset-cup is-right" /><span className="sx-headset-mic" />
      </span>
    </button>
    {menu && <section className="sx-helper-welcome" id={id + '-menu'} aria-labelledby={id + '-menu-title'}>
      <div className="sx-welcome-header">
        <h2 id={id + '-menu-title'} ref={menuTitle} tabIndex={-1}>{menu === 'welcome'
          ? <>Welcome to Smart Expedite <span aria-hidden="true">👋</span></>
          : menu === 'shipper' ? 'Shipper account' : 'Carrier account'}</h2>
        <button type="button" className="sx-welcome-close" aria-label="Dismiss welcome" onClick={dismiss}>×</button>
      </div>
      {menu === 'welcome' ? <>
        <p>How can we help you?</p>
        <div className="sx-quick-replies">
          <button type="button" onClick={() => choose('shipper')}>Shipper — Register or sign in</button>
          <button type="button" onClick={() => choose('carrier')}>Carrier — Register or sign in</button>
          <button type="button" onClick={() => { if (!dialog.current.querySelector('[name=message]').value) setInquiry(null); show(); }}>I have another question</button>
        </div>
      </> : <>
        <div className="sx-quick-replies">
          <a href={menu === 'shipper' ? SHIPPER_REGISTER_URL : CARRIER_REGISTER_URL}>Create {menu} account</a>
          <a href={SIGN_IN_URL}>Sign in</a>
        </div>
        <button type="button" className="sx-helper-back" onClick={() => choose('welcome')}>Back</button>
      </>}
    </section>}
    <dialog ref={dialog} id={id} className="sx-helper-panel" aria-labelledby={id + '-title'} onClose={closed}
      onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); dialog.current.close(); } }}>
      <div className="sx-helper-heading">
        <h2 id={id + '-title'} ref={title} tabIndex={-1}>Message support</h2>
        <button type="button" aria-label="Close help panel" onClick={() => dialog.current.close()}>×</button>
      </div>
      <p className="sx-helper-channel">Contact the team by email or <a href={WEB_APP_URL + 'help'}>open account chat</a>. <Link to="/about#reviews" onClick={() => dialog.current.close()}>Leave a review</Link>.</p>
      <form onSubmit={submit} onInput={() => { if (status === 'sent') setStatus(''); }}>
        <fieldset disabled={status === 'sending'}>
          {inquiry && <p>{inquiry.topic} · {inquiry.prompt}</p>}
          <label>I am a<select name="role" defaultValue="Other / Just have a question">
            <option>Shipper</option><option>Carrier</option><option>Other / Just have a question</option>
          </select></label>
          <input type="text" hidden tabIndex={-1} name="website" autoComplete="off" />
          <label>Message<textarea name="message" required rows={3} /></label>
          <div className="sx-helper-pair">
            <label>First name<input name="firstName" autoComplete="given-name" required /></label>
            <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
          </div>
          <div className="sx-helper-pair">
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" required /></label>
          </div>
          <label>Company (optional)<input name="company" autoComplete="organization" /></label>
          <label className="sx-helper-terms"><input type="checkbox" required />
            <span>I agree to the <a href="/terms" target="_blank" rel="noopener">Terms</a> and <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span>
          </label>
          <div className="sx-helper-verification">
            {challenge?.token ? <label>{challenge.question}
              <input key={challenge.token} name="captchaAnswer" required autoComplete="off" inputMode="numeric" />
              <input type="hidden" name="captchaToken" value={challenge.token} />
            </label> : challenge?.failed ? <span role="status">Verification unavailable. <button type="button" onClick={() => setAttempt(n => n + 1)}>Retry</button></span>
            : <span role="status">Loading verification…</span>}
          </div>
        </fieldset>
        {error && <p className="sx-helper-error" role="alert">{error}</p>}
        <div role="status">{status === 'sent' && 'Message sent.'}</div>
        <button type="submit" className="sx-btn sx-btn-primary" disabled={!challenge?.token || status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </form>
      <a className="sx-helper-phone" href="tel:+13313007200">Call (331) 300-7200</a>
    </dialog>
  </div>;
}
