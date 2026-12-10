import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DetailList from '../components/DetailList.jsx';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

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
      <section id="time-critical" className="section sx-scan">
        <div className="container">
          <h2>Time-critical freight</h2>
          <DetailList items={[
            ['clock', 'Same-day and next-day', 'Request a carrier for your pickup and delivery windows.'],
            ['truck', 'Small truckload', 'Book a dedicated vehicle for freight moving directly between docks.'],
            ['box', 'JIT and line-down', 'Coordinate parts and machinery deliveries with production schedules.'],
            ['route', 'AOG and medical parts', 'Move urgent components by road to an aircraft or healthcare facility.'],
            ['clock', 'Emergency recovery', 'Reach dispatch around the clock to coordinate a disrupted shipment.'],
          ]} />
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
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>{'Sprinter & Cargo Van'}</h3>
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
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Straight Truck (12–26')</h3>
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
      <section id="specialized" className="section sx-scan sx-photo-wash">
        <div className="container">
          <h2>Specialized freight</h2>
          <DetailList items={[
            ['box', 'White-glove delivery', 'Arrange inside placement, appointments and delivery photos.'],
            ['truck', 'Dedicated lanes', 'Plan recurring loads and carrier assignments under agreed contract terms.'],
            ['route', 'Facility transfers', 'Coordinate multi-stop moves between plants, warehouses and production sites.'],
          ]} />
          <div className="btn-group">
            <Link to="/#quote" className="btn btn-primary">Get a Quote</Link>
            <Link className="sx-text-link" to="/shippers#rate-factors">See what affects your freight rate</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
