import { useEffect, useId, useRef, useState } from 'react';
import { useQuoteRoute } from './quoteRouting.js';
import QuoteRoutePreview from './QuoteRoutePreview.jsx';
import { SUPPORT_URL } from './links.js';

// Equipment as the site already lists it (Home equipment slider, Services).
export const EQUIPMENT = [
  { value: 'cargo-van-low', maxLbs: 2500, image: 'van-low-roof', label: 'Cargo van, low roof' },
  { value: 'cargo-van-high', maxLbs: 3000, image: 'van-high-roof', label: 'Cargo van, high roof' },
  { value: 'sprinter-extended', maxLbs: 3000, image: 'van-extended', label: 'Extended Sprinter van' },
  { value: 'straight-12-16', maxLbs: 7000, image: 'truck-small', label: 'Straight truck, 12–16 ft' },
  { value: 'straight-17-20', maxLbs: 10000, image: 'truck-medium', label: 'Straight truck, 17–20 ft' },
  { value: 'straight-20-26', maxLbs: 12000, image: 'truck-large', label: 'Straight truck, 20–26 ft' },
  { value: 'help', label: 'Not sure, help me choose' },
];
const MAX_WEIGHT_LBS = 10000;
const EMPTY = {
  pickup: '', delivery: '', date: '', equipment: '', weight: '', pieces: '', notes: '',
  window: '', urgency: '', commodity: '', length: '', width: '', height: '', liftgate: false, team: false, twic: false,
};

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}
function validate(step, v) {
  const e = {};
  if (step === 1) {
    if (!/^\d{5}$/.test(v.pickup.trim())) e.pickup = 'Enter a five-digit pickup ZIP.';
    if (!/^\d{5}$/.test(v.delivery.trim())) e.delivery = 'Enter a five-digit delivery ZIP.';
    if (!v.date) e.date = 'Choose the pickup date.';
    else if (v.date < today()) e.date = 'Pick today or a later date.';
    if (!v.equipment) e.equipment = 'Choose a vehicle, or pick “Not sure, help me choose”.';
  }
  if (step === 2) {
    const w = Number(v.weight);
    if (!v.weight.trim()) e.weight = 'Enter the total weight in pounds.';
    else if (!Number.isFinite(w) || w <= 0) e.weight = 'Enter the weight as a number of pounds, like 2800.';
    else if (w > MAX_WEIGHT_LBS) e.weight = 'This load exceeds the demo’s weight limit.';
    else if (w > EQUIPMENT.find(vehicle => vehicle.value === v.equipment)?.maxLbs) e.weight = 'This load exceeds the selected vehicle’s preview capacity. Go back to choose larger equipment.';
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
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const routing = useQuoteRoute(values.pickup, values.delivery);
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
    setValues(v => ({ ...v, [name]: val }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
  };

  const go = n => { moved.current = true; setErrors({}); setStep(n); };

  const next = e => {
    e.preventDefault();
    const found = validate(step, values);
    if (step === 1) {
      for (const stop of ['pickup', 'delivery']) {
        if (routing[stop].error) found[stop] = routing[stop].error;
      }
    }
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

  return (
    <div className="sx-quote-stage" data-step={step}>
      <div className="sx-quote-photos" aria-hidden="true">
        {[1, 2, 3].map(n => <span key={n} data-visible={step === n} />)}
      </div>
      <div className="sx-quote">
        {step < 3 && <div className="sx-quote-head">
          <h2 id={`${id}-title`} className="sx-quote-title">Smart Expedite Marketplace</h2>
          <ol className="sx-steps" aria-label="Demo steps">
            {['Route', 'Load', 'Support'].map((s, i) => (
              <li key={s} aria-current={step === i + 1 ? 'step' : undefined} className={step > i + 1 ? 'done' : undefined}>{s}</li>
            ))}
          </ol>
        </div>}

        {step === 1 && (
          <form autoComplete="off" noValidate onSubmit={next} className="sx-form">
            <h3 className="sx-sr" tabIndex={-1} ref={headingRef}>Step 1 of 3: route and timing</h3>
            <div className="sx-grid">
              {field('pickup', 'Pickup ZIP code', <span className="sx-input-icon sx-i-pin"><input type="text" autoComplete="off" inputMode="numeric" placeholder="5-digit ZIP" {...aria('pickup')} /></span>)}
              {field('delivery', 'Delivery ZIP code', <span className="sx-input-icon sx-i-pin"><input type="text" autoComplete="off" inputMode="numeric" placeholder="5-digit ZIP" {...aria('delivery')} /></span>)}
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
            </details>
            {field('notes', 'Handling notes (optional)', <textarea rows={2} maxLength={400} placeholder="Liftgate, inside delivery, fragile parts…" {...aria('notes')} />)}
            {overweight && (
              <div className="sx-callout" role="status">
                Over {MAX_WEIGHT_LBS.toLocaleString('en-US')} lbs needs a planned shipment. <a href={SUPPORT_URL}>Contact Support</a> and we will look at the load with you.
              </div>
            )}
            <div className="sx-row">
              <button type="button" className="sx-btn sx-btn-ghost" onClick={() => go(1)}>Back</button>
              <button type="submit" className="sx-btn sx-btn-primary" disabled={overweight}>Continue to support</button>
            </div>
          </form>
        )}

        <QuoteRoutePreview routing={routing} equipment={values.equipment} options={EQUIPMENT} />

        {step === 3 && (
          <div className="sx-quote-result">
            <div className="sx-pricing-handoff">
              <p tabIndex={-1} ref={headingRef}>Please contact our support team for pricing.</p>
              <a className="sx-btn sx-btn-primary" href={SUPPORT_URL}>Contact Support</a>
            </div>
            <button type="button" className="sx-text-link" onClick={() => go(1)}>Edit route</button>
          </div>
        )}
      </div>
    </div>
  );
}
