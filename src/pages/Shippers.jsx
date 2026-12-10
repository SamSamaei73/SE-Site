import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import MetricRing from '../components/MetricRing.jsx';
import '../styles/freight-progress.css';
import ShipmentTimeline from '../components/ShipmentTimeline.jsx';
import InquiryButton from '../components/InquiryButton.jsx';
import DetailList from '../components/DetailList.jsx';
import { PREVIEW_POLICY } from '../home/indicativePricing.js';

// The full shipment process (the homepage journey keeps one-line captions).
const PROCESS = [
  { title: 'Request carrier offers', body: 'Post your route, equipment and load details in your shipper account.' },
  { title: 'Compare offers', body: 'Review each carrier, vehicle and proposed rate.' },
  { title: 'Book at a clear price', body: 'Choose a carrier and accept the offer and its terms.' },
  { title: 'Pickup and status', body: 'Follow pickup and in-transit updates in the app.' },
  { title: 'Delivery records', body: 'Review and approve the documents uploaded by the driver.' },
];

const PRICE_COMPONENTS = [
  { title: 'Carrier Rate', body: 'The amount quoted by the carrier.', icon: 'M2 6h12v11H2z M14 10h4l4 4v3h-8 M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4' },
  { title: 'Platform Fee', body: `The public estimate uses ${PREVIEW_POLICY.shipperFeeBasisPoints / 100}% with a $${PREVIEW_POLICY.minimumShipperFee / 100} minimum.`, icon: 'M5 3h14v18l-3-2-4 2-4-2-3 2z M8 8h8 M8 12h6' },
  { title: 'Your Total', body: 'Review the carrier rate and applicable fees together before booking.', icon: 'M4 5h16v14H4z M8 10h8 M8 14h8' },
];

export default function Shippers() {
  useRouteMeta('/shippers');

  return (
    <Layout variant="default">
      <section className="hero sx-hero-shippers">
        <div className="hero-overlay" />
        <div className="hero-glow" />
        <div className="container" style={{ position: 'relative', zIndex: '3' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center', padding: '4rem 0' }}>
            <h1>Request offers for your next expedited shipment.</h1>
            <p className="sx-hero-brief">Request offers from verified carriers and compare the full price before you book.</p>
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
          </div>
        </div>
      </section>
      <section id="process" className="section sx-scan">
        <div className="container">
          <h2>From Quote to Delivery</h2>
          <ShipmentTimeline steps={PROCESS} />
        </div>
      </section>
      <section className="section sx-map-wash sx-price-story" aria-labelledby="shipper-price-title">
        <div className="container sx-price-layout">
          <div className="sx-price-intro">
            <p className="section-label">Pricing Model</p>
            <h2 id="shipper-price-title">See Exactly What You Pay</h2>
            <p>The public calculator gives an estimate. Review the final rate and applicable charges in your account.</p>
          </div>
          <dl className="sx-price-ledger">
            {PRICE_COMPONENTS.map(({ title, body, icon }) => <div key={title} className={title === 'Your Total' ? 'sx-price-total' : undefined}>
              <dt>
                {title === 'Platform Fee' ? <MetricRing id="shipper-platform-fee" value={`${PREVIEW_POLICY.shipperFeeBasisPoints / 100}%`} compact decorative /> :
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"
                  strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={icon} /></svg>}
                {title}
              </dt>
              <dd>{body}</dd>
            </div>)}
          </dl>
        </div>
      </section>
      <section className="section sx-scan">
        <div className="container">
          <h2>Tracking and delivery records</h2>
          <DetailList items={[
            ['route', 'Shipment updates', 'See pickup, transit and delivery status in your account.'],
            ['check', 'Verified handoffs', 'The driver verifies identity at pickup and delivery.'],
            ['document', 'Shipment documents', 'Review the bill of lading, delivery photos and proof of delivery.'],
            ['document', 'Rate confirmations', 'Keep the agreed shipment terms with the bill of lading and proof of delivery.'],
            ['truck', 'Verified Carrier Network', <Link to="/about#broker-authority">Verify our broker authority and review our carrier checks.</Link>],
            ['clock', '24/7 dispatch', 'Contact operations about delays or a change at the dock.'],
          ]} />
        </div>
      </section>
      <section id="rate-factors" className="section sx-scan">
        <div className="container">
          <h2>What affects your rate</h2>
          <DetailList items={[
            ['route', 'Distance', 'Road mileage between pickup and delivery.'],
            ['truck', 'Equipment', <>Vehicle size, load weight and available capacity.{' '}
              <Link className="sx-text-link" to="/services#equipment">Compare cargo vans and straight trucks</Link></>],
            ['clock', 'Timing', <>Urgency, weekend pickups and after-hours appointments.{' '}
              <Link className="sx-text-link" to="/services#time-critical">Explore time-critical freight services</Link></>],
            ['box', 'Handling', 'Liftgate service, team drivers or site access requirements.'],
            ['route', 'Lane demand', 'Carrier availability on the requested route.'],
          ]} />
          <Link to="/#quote" className="btn btn-primary">Get a Quote</Link>
        </div>
      </section>
      <section className="section sx-scan"><div className="container">
        <h2>Ship with Transparency</h2>
        <div className="btn-group">
          <Link to="/#quote" className="btn btn-primary">Get a Quote</Link>
          <Link to="/about#contact-support" className="btn btn-secondary">Contact Operations</Link>
          <InquiryButton topic="Recurring lanes" prompt="Pickup regions, frequency and equipment">Discuss recurring lanes</InquiryButton>
        </div>
      </div></section>
    </Layout>
  );
}
