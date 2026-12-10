import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import InquiryButton from '../components/InquiryButton.jsx';
import DetailList from '../components/DetailList.jsx';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

const CORE_SPEED_SERVICES = [
  {
    anchor: "same-next-day",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2",
    title: "Same-Day & Next-Day Expedite",
    subtitle: "Confirmed pickup within 2 hours",
    description: "The moment you confirm, our platform identifies the nearest carrier with verified credentials and matching equipment. Dispatch happens instantly—not after hours of phone calls. Real-time GPS tracking begins the moment freight is loaded.",
    points: [
      "Instant matching to nearest FMCSA-verified carrier",
      "Confirmed pickup in 2 hours with driver details",
      "Transparent 8% flat fee—carrier rate visible before you book",
    ],
  },
  {
    anchor: "small-truckload",
    icon: "M2 6h12v11H2z M14 10h4l4 4v3h-8 M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4",
    title: "Direct-to-Shipper STL Logistics",
    subtitle: "No middlemen, no hidden spreads",
    description: "Small Truckload shipments move direct from your dock to the carrier—no broker layers inflating your costs. You see exactly what the carrier earns, and they see exactly what you pay.",
    points: [
      "Direct shipper-to-carrier model eliminates broker spreads",
      "Full rate transparency—you see the carrier's earnings",
      "Flat 8% service fee vs. 30-40% traditional broker markup",
    ],
    topic: "Small truckload",
    prompt: "Lane and equipment",
    action: "Discuss small truckload",
  },
  {
    anchor: "line-down",
    icon: "M3 20V9l6 3V8l6 3V4h5l1 16z M7 16h2 M13 16h2",
    title: "Industrial JIT & Critical Machinery",
    subtitle: "Production-critical response",
    description: "Production stoppages cost thousands per minute. When a line goes down or critical machinery needs to move, our instant carrier matching locates verified equipment within your pickup radius immediately.",
    points: [
      "Priority dispatch with closest available verified capacity",
      "Coordinated delivery windows aligned with production schedules",
      "Heavy machinery and oversized equipment handling",
    ],
    topic: "JIT and line-down",
    prompt: "Parts, dimensions and production cutoff",
    action: "Discuss JIT and line-down",
  },
  {
    anchor: "critical-parts",
    icon: "m3 15 7-3V5a2 2 0 0 1 4 0v7l7 3v2l-7-2v4l2 1v1l-4-1-4 1v-1l2-1v-4l-7 2z",
    title: "AOG & Critical Medical Parts",
    subtitle: "Aircraft-on-ground & healthcare priority",
    description: "Grounded aircraft cost upwards of $150,000 per hour. Medical equipment delays impact patient care. Our AOG and medical-critical service triggers immediate carrier matching.",
    points: [
      "Immediate dispatch—carrier matched and rolling within minutes",
      "Two-factor verification codes at pickup and delivery",
      "Aerospace and medical-grade documentation and audit trail",
    ],
    topic: "AOG or medical equipment",
    prompt: "Freight type, facility and handoff window",
    action: "Discuss AOG or medical equipment",
  },
  {
    anchor: "recovery",
    icon: "m13 2-10 12h8l-1 8 11-13h-8z",
    title: "Emergency & Recovery Freight",
    subtitle: "24/7 crisis response",
    description: "Supply chain disruptions don't follow business hours. Our 24/7 operations team dispatches carriers around the clock with the same instant matching, 2-hour pickup guarantee, and transparent pricing as daytime shipments. No surge markups. No emergency premiums.",
    points: [
      "24/7/365 dispatch with full operational staffing",
      "Multi-shipment coordination for recovery scenarios",
      "Same transparent pricing—no crisis markups",
    ],
    topic: "Emergency recovery",
    prompt: "Pickup location and recovery window",
    action: "Discuss emergency recovery",
  },
];

function ServicesVideo() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionAllowed(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  if (!motionAllowed || failed) return null;
  return <video className="sx-services-video" aria-hidden="true" muted autoPlay playsInline loop
    src="/assets/pages/services-background.mp4" onError={() => setFailed(true)} />;
}

export default function Services() {
  useRouteMeta('/services');

  return (
    <Layout variant="default">
      <section className="hero sx-hero-services">
        <ServicesVideo />
        <div className="hero-overlay" />
        <div className="container" style={{ position: 'relative', zIndex: '3' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', padding: '4rem 0' }}>
            <h1>Time-critical freight services</h1>
            <p className="sx-hero-brief">Move urgent freight by cargo van, Sprinter van or straight truck.</p>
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
      <section className="section sx-scan"><div className="container">
        <h2>How It Works</h2>
        <DetailList items={[
          ['document', 'Submit Shipment', 'Enter origin, destination, and freight details.'],
          ['truck', 'Request carrier offers', 'Review the carrier, equipment and pickup window before accepting an offer.'],
          ['route', 'Pickup & Tracking', 'Follow pickup verification and shipment updates in your account.'],
        ]} />
      </div></section>
      <section id="time-critical" className="section sx-scan">
        <div className="container">
          <header className="sx-speed-intro text-center">
            <p className="section-label">Core Speed Services</p>
            <h2>Time-Critical Expedited Freight</h2>
            <p>When minutes matter, our instant carrier matching and 2-hour pickup guarantee deliver execution you can count on—at rates that outperform traditional brokers.</p>
          </header>
          <div className="grid md-grid-2 gap-5 sx-speed-services">
            {CORE_SPEED_SERVICES.map(service => (
              <article className="card" id={service.anchor} key={service.anchor}>
                <div className="card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d={service.icon} /></svg>
                </div>
                <h3>{service.title}</h3>
                <p className="sx-speed-subtitle">{service.subtitle}</p>
                <p>{service.description}</p>
                <ul className="feature-list">{service.points.map(point => (
                  <li key={point}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m4 12 5 5L20 6" /></svg>{point}</li>
                ))}</ul>
                {service.action && <InquiryButton topic={service.topic} prompt={service.prompt}>{service.action}</InquiryButton>}
              </article>
            ))}
          </div>
          <Link className="sx-text-link" to="/shippers#process">See how expedited shipping works</Link>
        </div>
      </section>
      <section id="equipment" className="section sx-scan">
        <div className="container">
          <h2>Vans and straight trucks</h2>
          <p>Confirm dimensions, payload and handling requirements with the carrier before booking.</p>
          <div className="grid md-grid-2 gap-5">
            <div className="scroll-animate">
              <div className="card" style={{ padding: '0', overflow: 'hidden', height: '100%' }}>
                <div style={{ position: 'relative' }}>
                  <img
                    src="/assets/Cargo_van.jpg"
                    alt="Sprinter & Cargo Van"
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                  />{' '}
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 id="cargo-vans" style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>{'Sprinter & Cargo Van'}</h3>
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
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <h3 id="straight-trucks" style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Straight Truck (12–26')</h3>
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
      <section className="section sx-scan"><div className="container">
        <p className="section-label">Complete Transparency</p>
        <h2>Review your charges before you book</h2>
        <DetailList items={[
          ['truck', 'Carrier Rate', 'The carrier’s offer for moving your freight.'],
          ['document', 'Service Fee', 'Review the fee and any agreed handling or waiting charges in your account.'],
          ['check', 'Your Total', <Link to="/shippers#shipper-price-title">See Exactly What You Pay</Link>],
        ]} />
        <Link to="/about#contact-support" className="sx-text-link">Ask about handling or waiting charges</Link>
      </div></section>
      <section id="specialized" className="section sx-scan sx-photo-wash">
        <div className="container">
          <h2>Specialized freight</h2>
          <DetailList items={[
            ['box', 'White-glove delivery', <>Specify liftgate or inside placement, packaging, and appointment needs. Photographic documentation confirms final placement.{' '}<InquiryButton topic="White-glove delivery" prompt="Placement, packaging, liftgate and appointment">Discuss white-glove delivery</InquiryButton></>],
            ['truck', 'Dedicated lanes', <>Provide the lane, frequency, volume and cutoff times to discuss a recurring carrier assignment.{' '}<InquiryButton topic="Dedicated lanes" prompt="Lane, frequency, volume and cutoff times">Discuss dedicated lanes</InquiryButton></>],
            ['route', 'Facility transfers', <>Provide facility hours and handoff requirements for coordinated transfers between plants or warehouses.{' '}<InquiryButton topic="Facility transfers" prompt="Facilities, hours and handoff requirements">Discuss facility transfers</InquiryButton></>],
          ]} />
          <div className="btn-group">
            <Link to="/#quote" className="btn btn-primary">Get a Quote</Link>
            <Link className="sx-text-link" to="/shippers#rate-factors">See what affects your freight rate</Link>
          </div>
        </div>
      </section>
      <section className="section sx-scan"><div className="container">
        <h2>Ready to Ship?</h2>
        <div className="btn-group">
          <Link to="/#quote" className="btn btn-primary">Get a Quote</Link>
          <Link to="/about#contact-support" className="btn btn-secondary">Contact Operations</Link>
          <Link to="/about#broker-authority" className="sx-text-link">Verify our broker authority</Link>
        </div>
      </div></section>
    </Layout>
  );
}
