import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import { getContactChallenge, sendDemoRequest } from '../hooks/contactService.js';
import { readEarlyInput } from '../hooks/readEarlyInput.js';
import '../styles/BookDemo.css';

const BENEFITS = [
  ['Create shipments', 'M4 7h11v9H4z M15 10h3l2 3v3h-5 M7 18.5a1.5 1.5 0 1 0 0-.01 M17 18.5a1.5 1.5 0 1 0 0-.01 M8 11h4'],
  ['Live carrier bidding', 'M4 17l4-4 3 3 6-7 3 3 M16 6h4v4'],
  ['Shipment tracking', 'M12 21s6-5.6 6-10.5A6 6 0 0 0 6 10.5C6 15.4 12 21 12 21z M12 8.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
  ['Transparent pricing', 'M5 4h14v16H5z M9 8h6 M9 12h6 M9 16h3'],
  ['All shipments in one place', 'M4 5h7v6H4z M13 5h7v4h-7z M13 11h7v8h-7z M4 13h7v6H4z'],
];

const ZONES = [
  ['America/New_York', 'Eastern (ET)'], ['America/Chicago', 'Central (CT)'], ['America/Denver', 'Mountain (MT)'],
  ['America/Phoenix', 'Arizona (MST)'], ['America/Los_Angeles', 'Pacific (PT)'], ['America/Anchorage', 'Alaska (AKT)'],
  ['Pacific/Honolulu', 'Hawaii (HT)'],
];

function defaultZone() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (ZONES.some(([z]) => z === zone)) return zone;
  } catch { /* older browsers */ }
  return 'America/Chicago';
}

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const EMPTY = { name: '', email: '', phone: '', company: '', title: '', mc: '', date: '', time: '', zone: 'America/Chicago', message: '', privacy: false, captchaAnswer: '', website: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid work email.';
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number with area code.';
  if (!v.company.trim()) e.company = 'Enter your company name.';
  if (v.mc && !/^(MC[-\s]?)?\d{4,8}$/i.test(v.mc.trim())) e.mc = 'Enter the MC number as digits, like 123456.';
  if (v.date && v.date < today()) e.date = 'Choose today or a later date.';
  if (!v.privacy) e.privacy = 'Please acknowledge the Privacy Policy.';
  if (!v.captchaAnswer.trim()) e.captchaAnswer = 'Answer the verification question.';
  return e;
}

// Illustration of the marketplace flow: a shipment is posted, offers arrive, the load is tracked.
function MarketplaceScene() {
  return <div className="sx-demo-scene" aria-hidden="true">
    <svg viewBox="0 0 420 260" className="sx-demo-map">
      <defs>
        <linearGradient id="sx-demo-route" x1="0" x2="1"><stop offset="0" stopColor="#1EEBA7" stopOpacity=".2" /><stop offset="1" stopColor="#1EEBA7" /></linearGradient>
      </defs>
      {Array.from({ length: 9 }, (_, i) => <line key={'v' + i} x1={i * 52 + 6} y1="0" x2={i * 52 + 6} y2="260" className="sx-demo-grid" />)}
      {Array.from({ length: 6 }, (_, i) => <line key={'h' + i} x1="0" y1={i * 52 + 26} x2="420" y2={i * 52 + 26} className="sx-demo-grid" />)}
      <path id="sx-demo-lane" d="M70 170 C 140 90, 250 210, 350 96" className="sx-demo-lane" />
      <path d="M70 170 C 140 90, 250 210, 350 96" className="sx-demo-lane-glow" stroke="url(#sx-demo-route)" />
      <circle cx="70" cy="170" r="7" className="sx-demo-stop" /><circle cx="350" cy="96" r="7" className="sx-demo-stop is-end" />
      <circle r="5" className="sx-demo-truck"><animateMotion dur="5.5s" repeatCount="indefinite" rotate="auto"><mpath href="#sx-demo-lane" /></animateMotion></circle>
    </svg>
    <div className="sx-demo-card sx-demo-shipment">
      <span className="sx-demo-tag">New shipment</span>
      <strong>Pickup → Delivery</strong>
      <span>Cargo van · 2 pallets</span>
    </div>
    {[0, 1, 2].map(i => <div key={i} className="sx-demo-card sx-demo-offer" style={{ '--i': i }}>
      <span className="sx-demo-avatar" /><span>Carrier offer</span><i>✓</i>
    </div>)}
    <div className="sx-demo-card sx-demo-track"><span className="sx-demo-live" />In transit</div>
  </div>;
}

function MeetingBadge() {
  const days = Array.from({ length: 14 }, (_, i) => i);
  return <div className="sx-demo-meeting" aria-hidden="true">
    <div className="sx-demo-cal">
      <div className="sx-demo-cal-head"><span /><span /></div>
      <div className="sx-demo-cal-grid">{days.map(d => <i key={d} className={d === 9 ? 'is-picked' : undefined} />)}</div>
    </div>
    <div className="sx-demo-timer">
      <svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" className="sx-demo-timer-track" /><circle cx="22" cy="22" r="19" className="sx-demo-timer-fill" /></svg>
      <span><b>15</b>min</span>
    </div>
  </div>;
}

export default function BookDemo() {
  useRouteMeta('/book-a-demo');
  const id = useId();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [challenge, setChallenge] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('');
  const [failure, setFailure] = useState('');
  const pending = useRef(false);
  const doneRef = useRef(null);

  useEffect(() => {
    const early = readEarlyInput(id, ['name', 'email', 'phone', 'company', 'title', 'mc', 'date', 'time', 'message', 'privacy']);
    setValues(v => ({ ...v, ...early, zone: defaultZone() }));
  }, [id]);
  useEffect(() => {
    const controller = new AbortController();
    setChallenge(null);
    getContactChallenge(controller.signal).then(
      data => { if (!controller.signal.aborted) setChallenge(data); },
      () => { if (!controller.signal.aborted) setChallenge({ failed: true }); },
    );
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => { if (status === 'sent') doneRef.current?.focus(); }, [status]);

  const set = name => event => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setValues(v => ({ ...v, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: undefined }));
  };

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
    if (!challenge?.token) { setFailure('Verification is still loading. Please try again in a moment.'); return; }
    pending.current = true;
    setStatus('sending');
    setFailure('');
    const [firstName, ...rest] = values.name.trim().split(/\s+/);
    const zone = ZONES.find(([z]) => z === values.zone)?.[1] || values.zone;
    const when = values.date || values.time
      ? [values.date || 'any day', values.time || 'any time'].join(' at ') + ' ' + zone + ' (' + values.zone + ')'
      : 'No preference';
    const message = [
      'Book a Demo: 15-minute Smart Expedite demo request',
      'Job title: ' + (values.title.trim() || 'Not provided'),
      'MC Number: ' + (values.mc.trim() || 'Not provided'),
      'Preferred date and time: ' + when,
      '',
      values.message.trim() || 'No additional message.',
    ].join('\n');
    try {
      await sendDemoRequest({
        role: 'Other / Just have a question', firstName, lastName: rest.join(' ') || '-',
        company: values.company.trim(), email: values.email.trim(), phone: values.phone.trim(), message,
        website: values.website, captchaAnswer: values.captchaAnswer.trim(), captchaToken: challenge.token,
      });
      setStatus('sent');
    } catch (err) {
      setFailure(err instanceof TypeError ? 'Connection interrupted. Check your connection and try again.' : err.message);
      setStatus('');
      setValues(v => ({ ...v, captchaAnswer: '' }));
      setAttempt(n => n + 1);
    } finally {
      pending.current = false;
    }
  }

  const field = (name, label, input, required) => <div className={'sx-demo-field' + (errors[name] ? ' has-error' : '')}>
    <label htmlFor={`${id}-${name}`}>{label}{required && <span aria-hidden="true"> *</span>}</label>
    {input}
    {errors[name] && <p className="sx-demo-error" id={`${id}-${name}-err`}>{errors[name]}</p>}
  </div>;
  const attrs = (name, extra = {}) => ({
    id: `${id}-${name}`, name, value: values[name], onChange: set(name),
    'aria-invalid': errors[name] ? 'true' : undefined, 'aria-describedby': errors[name] ? `${id}-${name}-err` : undefined, ...extra,
  });

  return <Layout variant="default">
    <section className="sx-demo" aria-labelledby={`${id}-title`}>
      <div className="sx-demo-rain" aria-hidden="true" />
      <div className="container sx-demo-layout">
        <div className="sx-demo-intro">
          <p className="sx-demo-eyebrow"><span className="sx-demo-clock" aria-hidden="true" />15-minute personalised demo</p>
          <h1 id={`${id}-title`}>See Smart Expedite in Action</h1>
          <p className="sx-demo-sub">Discover how Smart Expedite simplifies expedited freight in a personalised 15-minute demo.</p>
          <MarketplaceScene />
          <ul className="sx-demo-benefits" aria-label="What the demo covers">
            {BENEFITS.map(([label, icon], i) => <li key={label} style={{ '--i': i }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
              {label}
            </li>)}
          </ul>
        </div>

        <div className="sx-demo-panel">
          {status === 'sent' ? <div className="sx-demo-done" role="status">
            <svg className="sx-demo-check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" /><path d="M20 33l8 8 16-17" /></svg>
            <h2 tabIndex={-1} ref={doneRef}>Demo request received</h2>
            <p>Our team will contact you to arrange your personalised 15-minute Smart Expedite demo.</p>
            <p className="sx-demo-fine">The meeting invitation and access link will be provided once the demo is scheduled.</p>
            <Link className="btn btn-secondary" to="/">Back to home</Link>
          </div> : <form className="sx-demo-form" noValidate onSubmit={submit} aria-labelledby={`${id}-form-title`}>
            <div className="sx-demo-form-head">
              <div>
                <h2 id={`${id}-form-title`}>Request your demo</h2>
                <p>No account needed.</p>
              </div>
              <MeetingBadge />
            </div>
            <fieldset disabled={status === 'sending'}>
              <div className="sx-demo-grid">
                {field('name', 'Full name', <input autoComplete="name" {...attrs('name')} />, true)}
                {field('email', 'Work email', <input type="email" autoComplete="email" {...attrs('email')} />, true)}
                {field('phone', 'Phone number', <input type="tel" autoComplete="tel" {...attrs('phone')} />, true)}
                {field('company', 'Company name', <input autoComplete="organization" {...attrs('company')} />, true)}
                {field('title', 'Job title (optional)', <input autoComplete="organization-title" {...attrs('title')} />)}
                {field('mc', 'MC Number (optional)', <input inputMode="numeric" placeholder="If applicable" {...attrs('mc')} />)}
              </div>
              <fieldset className={'sx-demo-when' + (errors.date ? ' has-error' : '')}>
                <legend>Preferred date and time (optional)</legend>
                <div>
                  <input type="date" min={today()} aria-label="Preferred date" {...attrs('date')} />
                  <input type="time" step="900" aria-label="Preferred time" {...attrs('time')} />
                  <select aria-label="Time zone" {...attrs('zone')}>{ZONES.map(([z, label]) => <option key={z} value={z}>{label}</option>)}</select>
                </div>
                {errors.date && <p className="sx-demo-error" id={`${id}-date-err`}>{errors.date}</p>}
              </fieldset>
              {field('message', 'Additional message (optional)', <textarea rows={3} maxLength={1000} placeholder="Lanes, volumes or questions you'd like covered" {...attrs('message')} />)}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden value={values.website} onChange={set('website')} />
              <div className={'sx-demo-verify' + (errors.captchaAnswer ? ' has-error' : '')}>
                {challenge?.question ? <>
                  <label htmlFor={`${id}-captchaAnswer`}>Verification: {challenge.question}</label>
                  <input key={challenge.token} inputMode="numeric" autoComplete="off" {...attrs('captchaAnswer')} />
                </> : challenge?.failed
                  ? <p role="status">Verification couldn’t load. <button type="button" className="sx-text-link" onClick={() => setAttempt(n => n + 1)}>Retry</button></p>
                  : <p role="status">Loading verification…</p>}
                {errors.captchaAnswer && <p className="sx-demo-error" id={`${id}-captchaAnswer-err`}>{errors.captchaAnswer}</p>}
              </div>
              <label className={'sx-demo-consent' + (errors.privacy ? ' has-error' : '')}>
                <input type="checkbox" checked={values.privacy} onChange={set('privacy')} id={`${id}-privacy`}
                  aria-invalid={errors.privacy ? 'true' : undefined} aria-describedby={errors.privacy ? `${id}-privacy-err` : undefined} />
                <span>I have read the <Link to="/privacy">Privacy Policy</Link> and agree that Smart Expedite may contact me about this demo.</span>
              </label>
              {errors.privacy && <p className="sx-demo-error" id={`${id}-privacy-err`}>{errors.privacy}</p>}
              {failure && <p className="sx-demo-failure" role="alert">{failure} You can also email <a href="mailto:support@smartexpedite.com">support@smartexpedite.com</a>.</p>}
              <button type="submit" className="btn btn-primary sx-demo-submit">
                {status === 'sending' ? <><span className="sx-demo-spin" aria-hidden="true" />Sending…</> : 'Request a Demo'}
              </button>
            </fieldset>
          </form>}
        </div>
      </div>
    </section>
  </Layout>;
}
