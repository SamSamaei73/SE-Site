import { useEffect, useId, useRef, useState } from 'react';
import { formatRouteMiles, useQuoteRoute } from './quoteRouting.js';
import QuoteRoutePreview from './QuoteRoutePreview.jsx';
import LocationField from './LocationField.jsx';
import RateLock from './RateLock.jsx';
import { readEarlyInput } from '../hooks/readEarlyInput.js';
import { REQUIREMENTS, buildDraft, registerUrl, signInUrl, supportEmailUrl } from './shipmentDraft.js';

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
const MAX_WEIGHT_LBS = 12000;
const MIN_CALC_MS = 1300;
const EMPTY = {
  pickup: '', delivery: '', date: '', time: '', equipment: '', weight: '', pieces: '', notes: '',
  length: '', width: '', height: '', requirements: [],
};

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function stopErrors(e, v, routing) {
  for (const stop of ['pickup', 'delivery']) {
    if (!v[stop].trim()) e[stop] = 'Enter a ' + stop + ' ZIP, city or address.';
    else if (routing[stop].pending) e[stop] = routing[stop].pending;
    else if (routing[stop].error) e[stop] = routing[stop].error;
  }
  if (!v.equipment) e.equipment = 'Choose a vehicle, or pick “Not sure, help me choose”.';
  return e;
}

function truckErrors(v, routing) {
  const e = stopErrors({}, v, routing);
  if (!v.date) e.date = 'Choose the pickup date.';
  else if (v.date < today()) e.date = 'Pick today or a later date.';
  const w = Number(v.weight);
  const vehicle = EQUIPMENT.find(item => item.value === v.equipment);
  if (!v.weight.trim()) e.weight = 'Enter the total weight in pounds.';
  else if (!Number.isFinite(w) || w <= 0) e.weight = 'Enter the weight as a number of pounds, like 2800.';
  else if (w > MAX_WEIGHT_LBS) e.weight = 'Over ' + MAX_WEIGHT_LBS.toLocaleString('en-US') + ' lbs needs a planned shipment. Contact Support.';
  else if (vehicle?.maxLbs && w > vehicle.maxLbs) e.weight = 'Above this vehicle’s ' + vehicle.maxLbs.toLocaleString('en-US') + ' lb capacity. Choose a larger vehicle.';
  for (const dimension of ['length', 'width', 'height']) {
    if (v[dimension] && !(Number(v[dimension]) > 0)) e[dimension] = 'Enter inches.';
  }
  if (v.pieces && !(Number(v.pieces) > 0 && Number.isInteger(Number(v.pieces)))) e.pieces = 'Enter a whole number.';
  return e;
}

export default function QuoteCard() {
  const [values, setValues] = useState(EMPTY);
  const [places, setPlaces] = useState({ pickup: null, delivery: null });
  const [errors, setErrors] = useState({});
  const [armed, setArmed] = useState(false);
  const [mode, setMode] = useState('calc'); // calc | result | truck | sent
  const [startedAt, setStartedAt] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const routing = useQuoteRoute(values.pickup, places.pickup, values.delivery, places.delivery, armed);
  const resultRef = useRef(null);
  const id = useId();

  useEffect(() => {
    setValues(v => ({ ...v, ...readEarlyInput(id, ['pickup', 'delivery', 'date', 'equipment']) }));
  }, [id]);

  useEffect(() => {
    // Retire only the draft key written by an earlier version of this widget.
    try { sessionStorage.removeItem('se.quote.v1'); } catch { /* storage may be disabled */ }
  }, []);

  // The estimate card appears after the route is drawn, never before it exists.
  const routeReady = Boolean(routing.route.value);
  useEffect(() => {
    if (!routeReady || revealed) return;
    const timer = setTimeout(() => setRevealed(true), Math.max(0, startedAt + MIN_CALC_MS - Date.now()));
    return () => clearTimeout(timer);
  }, [routeReady, revealed, startedAt]);

  function clearRoute() {
    setArmed(false);
    setRevealed(false);
    setMode(m => (m === 'result' ? 'calc' : m === 'sent' ? 'truck' : m));
  }

  const set = name => e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues(v => ({ ...v, [name]: val }));
    if (errors[name]) setErrors(er => ({ ...er, [name]: undefined }));
    if (mode === 'sent') setMode('truck');
  };
  const setStopText = stop => text => {
    setValues(v => ({ ...v, [stop]: text }));
    if (errors[stop]) setErrors(er => ({ ...er, [stop]: undefined }));
    clearRoute();
  };
  const setStopPlace = stop => place => { setPlaces(p => ({ ...p, [stop]: place })); clearRoute(); };
  const toggleRequirement = code => () => {
    setValues(v => ({
      ...v, requirements: v.requirements.includes(code) ? v.requirements.filter(c => c !== code) : [...v.requirements, code],
    }));
    if (mode === 'sent') setMode('truck');
  };

  function swap() {
    setValues(v => ({ ...v, pickup: v.delivery, delivery: v.pickup }));
    setPlaces(p => ({ pickup: p.delivery, delivery: p.pickup }));
    setErrors(er => ({ ...er, pickup: undefined, delivery: undefined }));
    clearRoute();
  }

  function focusFirst(found) {
    const first = Object.keys(found)[0];
    document.getElementById(`${id}-${first}`)?.focus();
  }

  function calculate(event) {
    event.preventDefault();
    const found = stopErrors({}, values, routing);
    setErrors(found);
    if (Object.keys(found).length) { focusFirst(found); return; }
    if (!armed || !routeReady) { setStartedAt(Date.now()); setRevealed(false); }
    setArmed(true);
    setMode('result');
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
  }

  function openTruck() {
    setMode('truck');
    setErrors({});
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      document.getElementById(`${id}-time`)?.focus({ preventScroll: true });
    });
  }

  function submitTruck(event) {
    event.preventDefault();
    const found = truckErrors(values, routing);
    setErrors(found);
    if (Object.keys(found).length) { focusFirst(found); return; }
    setArmed(true);
    setMode('sent');
  }

  const vehicle = EQUIPMENT.find(item => item.value === values.equipment);
  const pickupName = routing.pickup.value?.label || values.pickup;
  const deliveryName = routing.delivery.value?.label || values.delivery;
  const miles = routing.route.value ? formatRouteMiles(routing.route.value.miles) : '';
  const lane = [pickupName + ' → ' + deliveryName, miles, vehicle?.value !== 'help' ? vehicle?.label : 'Vehicle to be confirmed']
    .filter(Boolean).join(' · ');
  const draft = buildDraft(values, routing);
  const phase = mode === 'result' && !revealed ? 'calculating' : mode;

  const field = (name, label, input, hint) => (
    <div className={`sx-field${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={`${id}-${name}`}>{label}</label>
      {input}
      {hint && !errors[name] && <p className="sx-hint" id={`${id}-${name}-hint`}>{hint}</p>}
      {errors[name] && <p className="sx-error" id={`${id}-${name}-err`}>{errors[name]}</p>}
    </div>
  );
  const aria = (name, hint) => ({
    id: `${id}-${name}`, name, value: values[name], onChange: set(name),
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-err` : hint ? `${id}-${name}-hint` : undefined,
  });
  const stopField = (stop, label) => {
    const state = routing[stop];
    const status = state.loading ? <span className="sx-loc-spin" /> : state.point ? <span className="sx-loc-ok">✓</span> : null;
    return <div className="sx-calc-stop">
      <LocationField id={`${id}-${stop}`} label={label} kind={stop} text={values[stop]} place={places[stop]}
        onText={setStopText(stop)} onPlace={setStopPlace(stop)} error={errors[stop]} status={status}
        describedBy={errors[stop] ? `${id}-${stop}-err` : undefined} />
      {errors[stop] && <p className="sx-error sx-loc-error" id={`${id}-${stop}-err`}>{errors[stop]}</p>}
    </div>;
  };
  const dims = [values.length, values.width, values.height];

  return (
    <div className="sx-quote-stage" data-mode={mode}>
      <div className="sx-quote">
        <div className="sx-quote-head">
          <p className="sx-quote-eyebrow"><span aria-hidden="true" />Smart Expedite Marketplace</p>
          <h2 id={`${id}-title`} className="sx-quote-title">Live Calculator</h2>
          <p className="sx-quote-sub">Road miles and an Average Rate for van and straight-truck freight across the US.</p>
        </div>

        <div className="sx-calc">
          <form autoComplete="off" noValidate onSubmit={calculate} className="sx-form sx-calc-form" aria-labelledby={`${id}-title`}>
            <div className="sx-calc-stops">
              {stopField('pickup', 'Pickup')}
              <button type="button" className="sx-swap" onClick={swap} aria-label="Swap pickup and delivery" title="Swap pickup and delivery">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 4v15M3.5 15.5 7 19l3.5-3.5M17 20V5M13.5 8.5 17 5l3.5 3.5" /></svg>
              </button>
              {stopField('delivery', 'Delivery')}
            </div>
            <div className="sx-grid sx-calc-row">
              {field('date', 'Pickup date', <span className="sx-input-icon sx-i-cal"><input type="date" min={today()} {...aria('date')} /></span>)}
              {field('equipment', 'Vehicle', (
                <span className="sx-select">
                  <select {...aria('equipment')}>
                    <option value="" disabled>Choose a vehicle</option>
                    {EQUIPMENT.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </span>
              ))}
            </div>
            <div className={'sx-calc-vehicle' + (vehicle?.image ? ' has-vehicle' : '')} aria-hidden="true">
              {EQUIPMENT.filter(o => o.image).map(o => <img key={o.value} className={o.value === values.equipment ? 'is-selected' : ''}
                src={'/assets/home/equipment/quote/' + o.image + '.webp'} loading="lazy" alt="" />)}
            </div>
            <div className="sx-calc-actions">
              <button type="submit" className="sx-btn sx-btn-primary sx-btn-3d">Calculate</button>
              <button type="button" className="sx-btn sx-btn-outline" onClick={openTruck} aria-expanded={mode === 'truck' || mode === 'sent'}>Find a truck</button>
            </div>
          </form>

          <QuoteRoutePreview routing={routing} phase={phase} />
        </div>

        <div ref={resultRef} className="sx-calc-result">
          {mode === 'result' && !routing.route.error && !routing.pickup.error && !routing.delivery.error && <RateLock ready={revealed} lane={lane} showUrl={registerUrl(draft)} signInUrl={signInUrl(draft)} onFindTruck={openTruck} />}

          {(mode === 'truck' || mode === 'sent') && (
            <form autoComplete="off" noValidate onSubmit={submitTruck} className="sx-form sx-truck" aria-labelledby={`${id}-truck`}>
              <div className="sx-truck-head">
                <h3 id={`${id}-truck`} className="sx-step-title">Find a truck</h3>
                <p className="sx-hint">Uses the route, date and vehicle above. Carriers send offers once the load is posted in the app.</p>
              </div>
              <div className="sx-grid sx-truck-grid">
                {field('time', 'Pickup time (optional)', <input type="time" {...aria('time')} />)}
                {field('weight', 'Total weight (lbs)', <input type="text" inputMode="numeric" placeholder="2800" {...aria('weight')} />)}
                {field('pieces', 'Pieces or pallets (optional)', <input type="text" inputMode="numeric" placeholder="3" {...aria('pieces')} />)}
                <fieldset className={'sx-dims' + (errors.length || errors.width || errors.height ? ' has-error' : '')}>
                  <legend>Dimensions, inches (optional)</legend>
                  <div>{['length', 'width', 'height'].map(name => <input key={name} type="text" inputMode="decimal"
                    placeholder={name[0].toUpperCase()} aria-label={name[0].toUpperCase() + name.slice(1) + ' in inches'} {...aria(name)} />)}</div>
                  {(errors.length || errors.width || errors.height) && <p className="sx-error">Enter dimensions as positive inches.</p>}
                </fieldset>
              </div>
              <fieldset className="sx-reqs">
                <legend>Special requirements</legend>
                {REQUIREMENTS.map(([code, label]) => <label key={code} className="sx-chip-check">
                  <input type="checkbox" checked={values.requirements.includes(code)} onChange={toggleRequirement(code)} /><span>{label}</span>
                </label>)}
              </fieldset>
              {field('notes', 'Handling notes (optional)', <textarea rows={2} maxLength={400} placeholder="Inside delivery, fragile parts, appointment…" {...aria('notes')} />)}

              {mode === 'truck' && <div className="sx-row">
                <button type="submit" className="sx-btn sx-btn-primary sx-btn-3d">Continue</button>
                <button type="button" className="sx-btn sx-btn-ghost" onClick={() => setMode(revealed ? 'result' : 'calc')}>Back</button>
              </div>}

              {mode === 'sent' && <div className="sx-truck-next" role="status">
                <p><strong>Your request is ready to post.</strong> No truck is assigned yet. Post it from your account to receive carrier offers.</p>
                <div className="sx-row">
                  <a className="sx-btn sx-btn-primary sx-btn-3d" href={registerUrl(draft)}>Create account</a>
                  <a className="sx-btn sx-btn-outline" href={signInUrl(draft)}>Sign in to post</a>
                </div>
                <p className="sx-hint">Prefer email? <a href={supportEmailUrl([
                  'Pickup: ' + pickupName, 'Delivery: ' + deliveryName, miles && 'Road distance: ' + miles,
                  'Vehicle: ' + (vehicle?.label || ''), 'Pickup date: ' + values.date + (values.time ? ' ' + values.time : ''),
                  'Weight: ' + values.weight + ' lbs', values.pieces && 'Pieces: ' + values.pieces,
                  dims.some(Boolean) && 'Dimensions (in): ' + dims.map(x => x || '?').join(' × '),
                  values.requirements.length > 0 && 'Requirements: ' + values.requirements.map(c => REQUIREMENTS.find(r => r[0] === c)[1]).join(', '),
                  values.notes && 'Notes: ' + values.notes,
                ].filter(Boolean))}>Email this request to Support</a></p>
              </div>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
