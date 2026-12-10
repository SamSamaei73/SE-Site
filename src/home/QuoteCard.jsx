import { useEffect, useId, useRef, useState } from 'react';
import { useQuoteRoute } from './quoteRouting.js';
import QuoteEstimate from './QuoteEstimate.jsx';
import QuoteRoutePreview from './QuoteRoutePreview.jsx';
import { Link } from 'react-router-dom';
import { PREVIEW_POLICY } from './indicativePricing.js';
import { SHIPPER_REGISTER_URL, SIGN_IN_URL } from './links.js';

// Equipment as the site already lists it (Home equipment slider, Services).
export const EQUIPMENT = [
  { value: 'cargo-van-low', image: 'van-low-roof', label: 'Cargo van, low roof' },
  { value: 'cargo-van-high', image: 'van-high-roof', label: 'Cargo van, high roof' },
  { value: 'sprinter-extended', image: 'van-extended', label: 'Extended Sprinter van' },
  { value: 'straight-12-16', image: 'truck-small', label: 'Straight truck, 12–16 ft' },
  { value: 'straight-17-20', image: 'truck-medium', label: 'Straight truck, 17–20 ft' },
  { value: 'straight-20-26', image: 'truck-large', label: 'Straight truck, 20–26 ft' },
  { value: 'help', label: 'Not sure, help me choose' },
];
const MAX_WEIGHT_LBS = PREVIEW_POLICY.publicWeightLimit;
const EMPTY = {
  pickup: '', delivery: '', date: '', equipment: '', weight: '', pieces: '', notes: '',
  window: '', urgency: '', commodity: '', length: '', width: '', height: '', liftgate: false, team: false, twic: false,
};

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
const isPlace = v => /^\d{5}$/.test(v.trim()) || (/[a-z]/i.test(v) && v.trim().length >= 3);

function confirmedText(value) {
  return typeof value === 'string' && isPlace(value) ? value.trim() : '';
}

function validate(step, v) {
  const e = {};
  if (step === 1) {
    if (!v.pickup.trim()) e.pickup = 'Enter the pickup city and state, or its ZIP code.';
    else if (!isPlace(v.pickup)) e.pickup = 'Use a city and state (Elk Grove Village, IL) or a 5-digit ZIP.';
    if (!v.delivery.trim()) e.delivery = 'Enter the delivery city and state, or its ZIP code.';
    else if (!isPlace(v.delivery)) e.delivery = 'Use a city and state (Atlanta, GA) or a 5-digit ZIP.';
    if (!v.date) e.date = 'Choose the pickup date.';
    else if (v.date < today()) e.date = 'Pick today or a later date.';
    if (!v.equipment) e.equipment = 'Choose a vehicle, or pick “Not sure, help me choose”.';
  }
  if (step === 2) {
    const w = Number(v.weight);
    if (!v.weight.trim()) e.weight = 'Enter the total weight in pounds.';
    else if (!Number.isFinite(w) || w <= 0) e.weight = 'Enter the weight as a number of pounds, like 2800.';
    else if (w > MAX_WEIGHT_LBS) e.weight = 'This load exceeds the public estimator’s weight limit.';
    else if (w > PREVIEW_POLICY.equipment[v.equipment]?.maxLbs) e.weight = 'This load exceeds the selected vehicle’s preview capacity. Go back to choose larger equipment.';
    for (const dimension of ['length', 'width', 'height']) {
      if (v[dimension] && (!Number.isFinite(Number(v[dimension])) || Number(v[dimension]) <= 0)) {
        e[dimension] = 'Enter a positive measurement in inches.';
      }
    }
    if (v.pieces && !(Number(v.pieces) > 0 && Number.isInteger(Number(v.pieces)))) e.pieces = 'Enter a whole number of pieces, or leave it empty.';
  }
  return e;
}

export default function QuoteCard() {
  const [values, setValues] = useState(EMPTY);
  const [committed, setCommitted] = useState({ pickup: '', delivery: '' });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const routing = useQuoteRoute(committed.pickup, committed.delivery);
  const headingRef = useRef(null);
  const moved = useRef(false);
  const id = useId();

  useEffect(() => {
    // Retire only the draft key written by the previous version of this widget.
    try { sessionStorage.removeItem('se.quote.v1'); } catch { /* storage may be disabled */ }
  }, []);

  // Focus follows the visitor's own step change only, never a page load.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  const set = name => e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    if (name === 'pickup' || name === 'delivery') setCommitted(old => ({ ...old, [name]: '' }));
    setValues(v => ({ ...v, [name]: val }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const go = n => { moved.current = true; setErrors({}); setStep(n); };

  const next = e => {
    e.preventDefault();
    if (step === 1) setCommitted({ pickup: confirmedText(values.pickup), delivery: confirmedText(values.delivery) });
    const found = validate(step, values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      const input = document.getElementById(`${id}-${first}`);
      const details = input?.closest('details');
      if (details) details.open = true;
      input?.focus();
      return;
    }
    go(step + 1);
  };

  const overweight = Number(values.weight) > MAX_WEIGHT_LBS;

  const field = (name, label, input, hint) => (
    <div className={`sx-field${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={`${id}-${name}`}>{label}</label>
      {input}
      {hint && !errors[name] && <p className="sx-hint" id={`${id}-${name}-hint`}>{hint}</p>}
      {errors[name] && <p className="sx-error" id={`${id}-${name}-err`}>{errors[name]}</p>}
    </div>
  );
  const aria = (name, hint) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-err` : hint ? `${id}-${name}-hint` : undefined,
  });

  const commitLocation = event => {
    const { name, value } = event.target;
    setCommitted(old => ({ ...old, [name]: confirmedText(value) }));
  };

  return (
    <div className="sx-quote-stage" data-step={step}>
      <div className="sx-quote-photos" aria-hidden="true">
        {[1, 2, 3].map(n => <span key={n} data-visible={step === n} />)}
      </div>
      <div className="sx-quote">
        {step < 3 && <div className="sx-quote-head">
          <h2 id={`${id}-title`} className="sx-quote-title">Smart Expedite Marketplace</h2>
          <ol className="sx-steps" aria-label="Quote steps">
            {['Route', 'Load', 'Estimate'].map((s, i) => (
              <li key={s} aria-current={step === i + 1 ? 'step' : undefined} className={step > i + 1 ? 'done' : undefined}>{s}</li>
            ))}
          </ol>
        </div>}

        {step === 1 && (
          <form autoComplete="off" noValidate onSubmit={next} className="sx-form">
            <h3 className="sx-sr" tabIndex={-1} ref={headingRef}>Step 1 of 3: route and timing</h3>
            <div className="sx-grid">
              {field('pickup', 'Pickup city or ZIP', <span className="sx-input-icon sx-i-pin"><input type="text" autoComplete="off" placeholder="City, ST or ZIP" {...aria('pickup')} onBlur={commitLocation} /></span>)}
              {field('delivery', 'Delivery city or ZIP', <span className="sx-input-icon sx-i-pin"><input type="text" autoComplete="off" placeholder="City, ST or ZIP" {...aria('delivery')} onBlur={commitLocation} /></span>)}
              {field('date', 'Pickup date', <span className="sx-input-icon sx-i-cal"><input type="date" min={today()} {...aria('date')} /></span>)}
              {field('equipment', 'Equipment', (
                <span className="sx-select">
                  <select {...aria('equipment')}>
                    <option value="" disabled>Choose a vehicle</option>
                    {EQUIPMENT.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </span>
              ))}
            </div>
            <details className="sx-quote-options"><summary>Pickup timing (optional)</summary>
              <div className="sx-grid">
                {field('urgency', 'Urgency', <select {...aria('urgency')}>
                  <option value="">Choose urgency</option><option>Same-day pickup</option><option>Next-day pickup</option><option>Scheduled (2+ days)</option>
                </select>)}
                {field('window', 'Pickup window', <select {...aria('window')}>
                  <option value="">Choose a window</option><option>Morning (6am–12pm)</option><option>Afternoon (12pm–6pm)</option><option>Evening (6pm–10pm)</option><option>Flexible</option>
                </select>)}
              </div>
            </details>
            <button type="submit" className="sx-btn sx-btn-primary sx-btn-block">Continue to load details</button>
          </form>
        )}

        {step === 2 && (
          <form autoComplete="off" noValidate onSubmit={next} className="sx-form">
            <h3 className="sx-step-title" tabIndex={-1} ref={headingRef}>What are you shipping?</h3>
            <div className="sx-grid">
              {field('weight', 'Total weight (lbs)', <input type="text" inputMode="numeric" placeholder="2800" {...aria('weight', true)} />, `Up to ${MAX_WEIGHT_LBS.toLocaleString('en-US')} lbs for van and straight-truck freight.`)}
              {field('pieces', 'Pieces or pallets (optional)', <input type="text" inputMode="numeric" placeholder="3" {...aria('pieces')} />)}
            </div>
            <details className="sx-quote-options"><summary>Dimensions and special requirements (optional)</summary>
              <div className="sx-grid">
                {field('commodity', 'Commodity', <input maxLength={100} {...aria('commodity')} />)}
                {['length', 'width', 'height'].map(name => <div key={name}>
                  {field(name, name[0].toUpperCase() + name.slice(1) + ' (in)', <input type="number" min="0" step="any" {...aria(name)} />)}
                </div>)}
              </div>
              <div className="sx-row">{[['liftgate', 'Liftgate required'], ['team', 'Team drivers'], ['twic', 'TWIC required']].map(([name, label]) =>
                <label key={name}><input type="checkbox" checked={values[name]} onChange={set(name)} /> {label}</label>
              )}</div>
              <p className="sx-hint">The public estimate uses road miles, equipment and weight. Confirm fit and any handling charges before booking.</p>
            </details>
            {field('notes', 'Handling notes (optional)', <textarea rows={2} maxLength={400} placeholder="Liftgate, inside delivery, fragile parts…" {...aria('notes')} />)}
            {overweight && (
              <div className="sx-callout" role="status">
                Over {MAX_WEIGHT_LBS.toLocaleString('en-US')} lbs needs a planned shipment. <Link to="/about#contact-support">Contact the team</Link> and we will look at the load with you.
              </div>
            )}
            <div className="sx-row">
              <button type="button" className="sx-btn sx-btn-ghost" onClick={() => go(1)}>Back</button>
              <button type="submit" className="sx-btn sx-btn-primary" disabled={overweight}>View estimate</button>
            </div>
          </form>
        )}

        <QuoteRoutePreview routing={routing} equipment={values.equipment} options={EQUIPMENT} />

        {step === 3 && (
          <div className="sx-quote-result">
            <QuoteEstimate values={values} routing={routing} headingRef={headingRef} />
            <div className="sx-row sx-result-actions">
              <a className="sx-btn sx-btn-primary" href={SHIPPER_REGISTER_URL}>Create Shipper Account</a>
              <a className="sx-btn sx-btn-ghost" href={SIGN_IN_URL}>Sign In</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
