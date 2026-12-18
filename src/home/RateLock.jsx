// The calculator never holds a price: this card is a locked placeholder whose
// bars encode no number. The rate itself is only to be shown inside the
// Smart Expedite web app (see docs/live-calculator-integration.md).
function Lock() {
  return <svg className="sx-lock" viewBox="0 0 48 56" aria-hidden="true">
    <defs>
      <linearGradient id="sx-lock-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3dffc0" /><stop offset=".55" stopColor="#12b980" /><stop offset="1" stopColor="#06684a" />
      </linearGradient>
      <linearGradient id="sx-lock-shackle" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#d9fff1" /><stop offset=".5" stopColor="#8af5cf" /><stop offset="1" stopColor="#2aa57c" />
      </linearGradient>
    </defs>
    <path className="sx-lock-shackle" d="M14 26V17a10 10 0 0 1 20 0v9" fill="none" stroke="url(#sx-lock-shackle)" strokeWidth="5" strokeLinecap="round" />
    <rect x="6" y="24" width="36" height="28" rx="8" fill="#04110b" opacity=".55" transform="translate(1.5 2)" />
    <rect x="6" y="24" width="36" height="28" rx="8" fill="url(#sx-lock-body)" />
    <rect x="9" y="26.5" width="30" height="6" rx="3" fill="#fff" opacity=".22" />
    <circle cx="24" cy="37" r="3.6" fill="#04241a" /><rect x="22.5" y="38" width="3" height="7" rx="1.5" fill="#04241a" />
  </svg>;
}

export default function RateLock({ ready, lane, showUrl, signInUrl, onFindTruck }) {
  return <section className={'sx-rate-card' + (ready ? ' is-ready' : '')} aria-labelledby="sx-rate-title" aria-busy={!ready}>
    <div className="sx-rate-glow" aria-hidden="true" />
    <header className="sx-rate-head">
      <h3 id="sx-rate-title">Average Rate</h3>
      <p className="sx-rate-lane">{lane}</p>
    </header>
    <div className="sx-rate-locked">
      <span className="sx-rate-blur" aria-hidden="true"><i>$</i><b /><b /><b /><b /></span>
      <span className="sx-rate-scan" aria-hidden="true" />
      <Lock />
      <span className="sx-sr">{ready ? 'Average Rate locked. Create an account to view it.' : 'Preparing your route…'}</span>
    </div>
    <div className="sx-rate-actions">
      <a className="sx-btn sx-rate-show" href={showUrl} aria-disabled={!ready || undefined} tabIndex={ready ? undefined : -1}>
        <span>Show rate</span>
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
      </a>
      <button type="button" className="sx-btn sx-btn-outline sx-rate-truck" onClick={onFindTruck}>Find a truck</button>
    </div>
    <p className="sx-rate-copy">Create an account to view your estimated rate</p>
    <p className="sx-rate-signin">Already a shipper? <a href={signInUrl}>Sign in</a></p>
  </section>;
}
