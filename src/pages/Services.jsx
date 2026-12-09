import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

export default function Services() {
  useRouteMeta('/services');

  return (
    <Layout variant="default">
      <section className="hero sx-hero-services">
        <div className="hero-overlay" />
        <div className="hero-glow" />
        <div className="container" style={{ position: 'relative', zIndex: '3' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', padding: '4rem 0' }}>
            <div className="scroll-animate">
              <span className="chip">
                <span className="chip-dot" /> Instant Carrier Matching • Confirmed Pickup ≤2 Hours
              </span>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h1>
                Expedited Freight Services
                <br />
                <span className="text-emerald">by Cargo Van and Straight Truck</span>
              </h1>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '64ch', margin: '0 auto 2rem' }}>
                Same-day and next-day expedites, JIT and line-down recovery, and AOG and critical parts, moved by
                cargo vans, Sprinter vans and straight trucks from 12 to 26 feet.
              </p>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="btn-group justify-center">
                <Link to="/#quote" className="btn btn-primary">
                  Get a Quote
                </Link>{' '}
                <Link to="/about#contact-support" className="btn btn-secondary">
                  Contact Operations
                </Link>
              </div>
            </div>
            <nav className="sx-jump" aria-label="Services on this page">
              <a href="#time-critical">Time-critical freight</a>
              <a href="#equipment">Vans and straight trucks</a>
              <a href="#specialized">Specialized freight</a>
            </nav>
          </div>
        </div>
      </section>
      <section className="section" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="scroll-animate">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '0',
                background: 'linear-gradient(135deg, rgba(29, 122, 51, 0.06) 0%, rgba(29, 122, 51, 0.02) 100%)',
                border: '1px solid rgba(29, 122, 51, 0.15)',
                borderRadius: '1rem',
                padding: '1.75rem 2.5rem',
              }}
            >
              <div style={{ padding: '0.5rem 1.5rem' }}>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--emerald-light)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {'Industrial JIT & Critical Machinery'}
                </span>
              </div>{' '}
              <span style={{ color: 'rgba(29, 122, 51, 0.35)', fontSize: '1.25rem' }} className="md-show">
                |
              </span>{' '}
              <div style={{ padding: '0.5rem 1.5rem' }}>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--emerald-light)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {'AOG & Critical Medical Parts'}
                </span>
              </div>{' '}
              <span style={{ color: 'rgba(29, 122, 51, 0.35)', fontSize: '1.25rem' }} className="md-show">
                |
              </span>{' '}
              <div style={{ padding: '0.5rem 1.5rem' }}>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--emerald-light)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {'Same-Day & Next-Day Expedite'}
                </span>
              </div>{' '}
              <span style={{ color: 'rgba(29, 122, 51, 0.35)', fontSize: '1.25rem' }} className="md-show">
                |
              </span>{' '}
              <div style={{ padding: '0.5rem 1.5rem' }}>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--emerald-light)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Direct-to-Shipper STL Logistics
                </span>
              </div>{' '}
              <span style={{ color: 'rgba(29, 122, 51, 0.35)', fontSize: '1.25rem' }} className="md-show">
                |
              </span>{' '}
              <div style={{ padding: '0.5rem 1.5rem' }}>
                <span
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '15px',
                    fontWeight: '600',
                    color: 'var(--emerald-light)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {'Emergency & Recovery'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="time-critical" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Core Speed Services</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>Time-Critical Expedited Freight</h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                When minutes matter, our instant carrier matching and 2-hour pickup guarantee deliver execution you can
                count on—at rates that outperform traditional brokers.
              </p>
            </div>
          </div>
          <div className="grid md-grid-2 gap-5">
            <div className="scroll-animate">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" /> <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{'Same-Day & Next-Day Expedite'}</h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  Confirmed pickup within 2 hours
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  The moment you confirm, our platform identifies the nearest carrier with verified credentials and
                  matching equipment. Dispatch happens instantly—not after hours of phone calls. Real-time GPS tracking
                  begins the moment freight is loaded.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Instant matching to nearest FMCSA-verified carrier
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Confirmed pickup in 2 hours with driver details
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Transparent 8% flat fee—carrier rate visible before you book
                  </li>
                </ul>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" /> <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />{' '}
                    <circle cx="5.5" cy="18.5" r="2.5" /> <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Direct-to-Shipper STL Logistics</h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  No middlemen, no hidden spreads
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  Small Truckload shipments move direct from your dock to the carrier—no broker layers inflating your
                  costs. You see exactly what the carrier earns, and they see exactly what you pay.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Direct shipper-to-carrier model eliminates broker spreads
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Full rate transparency—you see the carrier's earnings
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Flat 8% service fee vs. 30-40% traditional broker markup
                  </li>
                </ul>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />{' '}
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>
                  {'Industrial JIT & Critical Machinery'}
                </h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  Production-critical response
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  Production stoppages cost thousands per minute. When a line goes down or critical machinery needs to
                  move, our instant carrier matching locates verified equipment within your pickup radius immediately.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Priority dispatch with closest available verified capacity
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Coordinated delivery windows aligned with production schedules
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Heavy machinery and oversized equipment handling
                  </li>
                </ul>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{'AOG & Critical Medical Parts'}</h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  {'Aircraft-on-ground & healthcare priority'}
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  Grounded aircraft cost upwards of $150,000 per hour. Medical equipment delays impact patient care. Our
                  AOG and medical-critical service triggers immediate carrier matching.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Immediate dispatch—carrier matched and rolling within minutes
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Two-factor verification codes at pickup and delivery
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Aerospace and medical-grade documentation and audit trail
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="scroll-animate" data-delay="400" style={{ marginTop: '1.25rem' }}>
            <div className="card" style={{ padding: '1.75rem' }}>
              <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{'Emergency & Recovery Freight'}</h3>
              <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                24/7 crisis response
              </p>
              <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                Supply chain disruptions don't follow business hours. Our 24/7 operations team dispatches carriers
                around the clock with the same instant matching, 2-hour pickup guarantee, and transparent pricing as
                daytime shipments. No surge markups. No emergency premiums.
              </p>
              <ul
                className="feature-list"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '0' }}
              >
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  24/7/365 dispatch with full operational staffing
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  Multi-shipment coordination for recovery scenarios
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  Same transparent pricing—no crisis markups
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="equipment" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Equipment Options</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>Right-Sized Capacity, Instantly Matched</h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                Our network spans thousands of verified vehicles nationwide. When you book, we match you to the nearest
                available equipment—not whoever happens to call back first.
              </p>
            </div>
          </div>
          <div className="grid md-grid-2 gap-5">
            <div className="scroll-animate">
              <div className="card" style={{ padding: '0', overflow: 'hidden', height: '100%' }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src="/assets/Cargo_van.jpg"
                    alt="Sprinter & Cargo Van"
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />{' '}
                  <span
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'var(--emerald)',
                      color: 'var(--ink-strong)',
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '0.375rem 0.75rem',
                      borderRadius: '9999px',
                    }}
                  >
                    Fastest Dispatch
                  </span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>{'Sprinter & Cargo Van'}</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    The most responsive equipment class in our network. Positioned across every major metro and
                    industrial corridor for the fastest pickup times on shipments under 4,500 lbs.
                  </p>
                  <div style={{ display: 'flex', gap: '2rem' }}>
                    <div>
                      <div className="text-emerald" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        2-4
                      </div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>
                        Pallets
                      </div>
                    </div>
                    <div>
                      <div className="text-emerald" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        4,500 lbs
                      </div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>
                        Max Payload
                      </div>
                    </div>
                    <div>
                      <div className="text-emerald" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        Nationwide
                      </div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>
                        Coverage
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="card" style={{ padding: '0', overflow: 'hidden', height: '100%' }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src="/assets/16_footer.jpg"
                    alt="Straight Truck"
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />{' '}
                  <span
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'var(--emerald)',
                      color: 'var(--ink-strong)',
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '0.375rem 0.75rem',
                      borderRadius: '9999px',
                    }}
                  >
                    High Capacity
                  </span>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Straight Truck (12–26')</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    For shipments requiring more capacity than a van but faster service than LTL. Multiple
                    configurations from 12-foot to 26-foot accommodate 6-14 pallets up to 10,000 lbs.
                  </p>
                  <div style={{ display: 'flex', gap: '2rem' }}>
                    <div>
                      <div className="text-emerald" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        6-14
                      </div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>
                        Pallets
                      </div>
                    </div>
                    <div>
                      <div className="text-emerald" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        10,000 lbs
                      </div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>
                        Max Payload
                      </div>
                    </div>
                    <div>
                      <div className="text-emerald" style={{ fontSize: '1.25rem', fontWeight: '700' }}>
                        Liftgate
                      </div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>
                        Available
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="specialized" className="section sx-photo-wash">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Value-Added Services</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>Specialized Freight Solutions</h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                Extended capabilities for shipments requiring additional handling, security, or coordination—all with
                the same instant matching, transparent pricing, and 2-hour pickup commitment.
              </p>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5">
            <div className="scroll-animate">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{'White-Glove & Controlled Delivery'}</h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  Premium handling standards
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  Inside delivery, product placement, and precise appointment coordination. Photographic documentation
                  confirms delivery condition and final placement.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Inside delivery with product placement
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Scheduled appointment coordination
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Photo documentation of final placement
                  </li>
                </ul>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="8.5" cy="7" r="4" />
                    <line x1="20" y1="8" x2="20" y2="14" />
                    <line x1="23" y1="11" x2="17" y2="11" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{'Dedicated & Contract Expedite'}</h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  Consistent capacity commitment
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  Consistent carrier assignment with locked-in rates for regular expedited volumes. Carriers develop
                  familiarity with your facilities and requirements.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Consistent carrier assignment on defined lanes
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Contracted rates with spot market protection
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Service level agreements with guarantees
                  </li>
                </ul>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="card" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '54px', height: '54px', marginBottom: '1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{'Plant-to-Plant & Inter-Facility'}</h3>
                <p className="text-emerald" style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem' }}>
                  Internal logistics coordination
                </p>
                <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.25rem' }}>
                  Coordinated transfers between your own facilities with synchronized scheduling aligned to production
                  cycles. Multi-stop routing for consolidation moves.
                </p>
                <ul className="feature-list">
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Coordinated multi-facility scheduling
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Multi-stop routing for consolidation
                  </li>
                  <li>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>{' '}
                    Full documentation for audit compliance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="scroll-animate scale">
            <div className="cta-section">
              <p className="section-label">Ready to Ship?</p>
              <h2>Need a vehicle for a time-critical load?</h2>
              <p style={{ maxWidth: '58ch', margin: '0 auto 2rem' }}>
                Get a quote in seconds. See exactly what you pay and what the carrier receives. Pickup confirmed in 2
                hours or less.
              </p>
              <div className="btn-group justify-center" style={{ marginBottom: '2rem' }}>
                <Link to="/#quote" className="btn btn-primary">
                  Get a Quote
                </Link>{' '}
                <Link to="/about#contact-support" className="btn btn-secondary">
                  Contact Operations
                </Link>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem' }}>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px', fontWeight: '600' }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: 'var(--emerald)' }}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  Instant Carrier Matching
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px', fontWeight: '600' }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: 'var(--emerald)' }}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  2-Hour Pickup Guarantee
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px', fontWeight: '600' }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: 'var(--emerald)' }}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  8% Flat—No Hidden Fees
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '14px', fontWeight: '600' }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ color: 'var(--emerald)' }}
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>{' '}
                  100% Transparent Pricing
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
