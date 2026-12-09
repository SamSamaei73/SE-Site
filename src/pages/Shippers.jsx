import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import MetricRing from '../components/MetricRing.jsx';
import '../styles/freight-progress.css';
import ShipmentTimeline from '../components/ShipmentTimeline.jsx';
import pageCss from '../styles/Shippers.css?raw';

// The full shipment process (the homepage journey keeps one-line captions).
const PROCESS = [
  { title: 'Request carrier offers', body: 'Enter the route, pickup date, equipment and load in the quote, then continue in your shipper account. Nothing is sent until you post it there.' },
  { title: 'Compare offers', body: 'Carriers running cargo vans, Sprinter vans and straight trucks from 12 to 26 feet respond. Each offer names the carrier and the vehicle.' },
  { title: 'Book at a clear price', body: 'An offer shows what the carrier is paid, the marketplace fee and the total. The price you accept is the one on the booking.' },
  { title: 'Pickup and status', body: 'The pickup is marked on the load. Booking, pickup, in transit and delivery appear as steps in the web app and the mobile app.' },
  { title: 'Delivery records', body: 'The driver uploads the delivery documents to the load. You review and approve the delivery package in the app.' },
];

const PRICE_COMPONENTS = [
  { title: 'Carrier Rate', body: 'What the carrier actually earns for the move.', icon: 'M2 6h12v11H2z M14 10h4l4 4v3h-8 M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4' },
  { title: 'Platform Fee', body: '8% flat fee covers support and tech.', icon: 'M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h6' },
  { title: 'Your Total', body: 'Carrier rate + 8% fee. Simple math.', icon: 'M4 5h16v14H4z M8 10h8 M8 14h8' },
  { title: 'No Surprises', body: 'The price at booking is the price you pay.', icon: 'M12 2l8 4v6c0 5-5 8-8 10-3-2-8-5-8-10V6z M8 12l3 3 5-6' },
];

export default function Shippers() {
  useRouteMeta('/shippers');

  return (
    <Layout variant="default">
      <style>{pageCss}</style>
      <section className="hero sx-hero-shippers">
        <div className="hero-overlay" />
        <div className="hero-glow" />
        <div className="container" style={{ position: 'relative', zIndex: '3' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center', padding: '4rem 0' }}>
            <div className="scroll-animate">
              <span className="chip">
                <span className="chip-dot" /> For Shippers
              </span>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h1>
                Transparent Expedited Freight
                <br />
                <span className="text-emerald">No Hidden Markups</span>
              </h1>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '64ch', margin: '0 auto 2rem' }}>
                See exactly what you're paying. We show you the carrier rate and our{' '}
                <strong style={{ color: 'var(--ink-strong)' }}>flat 8% service fee</strong> separately—no mystery spreads, no
                surprise invoices, no games. You're paying for{' '}
                <strong style={{ color: 'var(--ink-strong)' }}>movement, not markup</strong>.
              </p>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="btn-group justify-center">
                <Link to="/#quote" className="btn btn-primary">
                  Get a Quote
                </Link>{' '}
                <Link to="/about#contact-support" className="btn btn-secondary">
                  Request Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label">Platform Features</p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>Built for Shippers Who Demand More</h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '68ch', margin: '0 auto' }}>
                Transparency, verification, and execution—without the traditional broker markup.
              </p>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5">
            <div className="scroll-animate">
              <div className="card feature-card" style={{ height: '100%' }}>
                <MetricRing id="shipper-pricing" value="8%" compact decorative />
                <h3 style={{ fontSize: '1.125rem' }}>Transparent Pricing</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Carrier rate and 8% platform fee shown separately on every quote. No hidden markups, no surprise
                  charges. You see what the truck gets paid. We show what we earn. That's the model.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>Real-Time Visibility</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Live GPS tracking from pickup to delivery. Geofenced updates, proactive ETAs. No chasing drivers for
                  updates. Delays and exceptions flagged automatically.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="card feature-card" style={{ height: '100%' }}>
                <MetricRing id="shipper-dispatch" value="24/7" compact decorative />
                <h3 style={{ fontSize: '1.125rem' }}>24/7 Dispatch Support</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Dedicated operations teams engaged throughout the shipment lifecycle. Escalations, exceptions,
                  proactive communication — all managed. Included in your 8%. No extra fees.
                </p>
              </div>
            </div>
            <div className="scroll-animate">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>Chain of Custody</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Every shipment is protected by carrier authentication at origin and destination. Unauthorized pickups,
                  driver substitutions, and identity fraud — stopped before they start.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>Complete Documentation</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Rate confirmations, BOLs, and PODs with photo verification and electronic signatures. Centralized,
                  searchable, and audit-ready. No chasing paperwork.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="card feature-card" style={{ height: '100%' }}>
                <div className="icon-wrap">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem' }}>Verified Carrier Network</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  We come from the carrier side and know who to trust. Every carrier is vetted for authority, insurance,
                  safety and operational track record. We know exactly who we deploy. That's the difference.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section sx-map-wash sx-price-story" aria-labelledby="shipper-price-title">
        <div className="container sx-price-layout">
          <div className="sx-price-intro">
            <p className="section-label">Pricing Model</p>
            <h2 id="shipper-price-title">See Exactly What You Pay</h2>
            <p>Our 8% platform fee is disclosed on every quote. You see the carrier's rate, you see our fee, and you see your total. No hidden spreads.</p>
          </div>
          <dl className="sx-price-ledger">
            {PRICE_COMPONENTS.map(({ title, body, icon }) => <div key={title} className={title === 'Your Total' ? 'sx-price-total' : undefined}>
              <dt>
                {title === 'Platform Fee' ? <MetricRing id="shipper-platform-fee" value="8%" compact decorative /> :
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"
                  strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icon} /></svg>}
                {title}
              </dt>
              <dd>{body}</dd>
            </div>)}
          </dl>
        </div>
      </section>
      <section id="process" className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '2.5rem' }}>
            <h2>From Quote to Delivery</h2>
            <p style={{ maxWidth: '62ch', margin: '0 auto' }}>
              An estimate, a carrier's offer and a booking are separate steps, and you see each one before the next.
            </p>
          </div>
          <ShipmentTimeline steps={PROCESS} />
          <div className="btn-group justify-center" style={{ marginTop: '2.5rem' }}>
            <Link to="/#quote" className="btn btn-primary">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
      <section id="rate-factors" className="section">
        <div className="container">
          <div>
            <div className="text-center" style={{ marginBottom: '3rem' }}>
              <div className="scroll-animate">
                <p className="section-label" style={{ color: 'var(--muted-foreground)' }}>
                  Pricing Factors
                </p>
              </div>
              <div className="scroll-animate" data-delay="100">
                <h2>What Affects Your Rate</h2>
              </div>
            </div>
            <div className="grid md-grid-3 gap-5">
              <div className="scroll-animate">
                <div className="card" style={{ height: '100%' }}>
                  <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>Distance</strong>{' '}
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Mileage is the primary factor. Longer distances typically have lower per-mile rates than short
                    urgent runs.
                  </p>
                </div>
              </div>
              <div className="scroll-animate" data-delay="100">
                <div className="card" style={{ height: '100%' }}>
                  <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>Equipment</strong>{' '}
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Vehicle size affects cost. Cargo vans are most economical; 26' box trucks cost more but carry larger
                    loads.
                  </p>
                </div>
              </div>
              <div className="scroll-animate" data-delay="200">
                <div className="card" style={{ height: '100%' }}>
                  <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>Urgency</strong>{' '}
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Same-day and critical shipments command premium rates. Scheduled pickups with flexibility cost less.
                  </p>
                </div>
              </div>
              <div className="scroll-animate" data-delay="100">
                <div className="card" style={{ height: '100%' }}>
                  <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>Time of Day</strong>{' '}
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    After-hours and weekend pickups may have surcharges. Standard business hours offer best rates.
                  </p>
                </div>
              </div>
              <div className="scroll-animate" data-delay="200">
                <div className="card" style={{ height: '100%' }}>
                  <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>Special Handling</strong>{' '}
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Liftgate, team drivers, hazmat certification, and TWIC requirements add to the base rate.
                  </p>
                </div>
              </div>
              <div className="scroll-animate" data-delay="300">
                <div className="card" style={{ height: '100%' }}>
                  <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>
                    Market Conditions
                  </strong>{' '}
                  <p className="text-muted" style={{ fontSize: '14px' }}>
                    Carrier availability in your area affects pricing. High-demand lanes may cost more during peak
                    times.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="scroll-animate scale">
            <div className="cta-section">
              <p className="section-label">Ready to Get Started?</p>
              <h2>Ship with Transparency</h2>
              <p style={{ maxWidth: '58ch', margin: '0 auto 2rem' }}>
                Get a quote in minutes. See exactly what you'll pay. Experience expedited freight done right—without the
                hidden broker markups.
              </p>
              <div className="btn-group justify-center">
                <Link to="/#quote" className="btn btn-primary">
                  Get a Quote
                </Link>{' '}
                <Link to="/about#contact-support" className="btn btn-secondary">
                  Contact Operations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
