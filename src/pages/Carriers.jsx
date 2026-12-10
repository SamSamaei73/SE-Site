import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

import DetailList from '../components/DetailList.jsx';
import { CARRIER_REGISTER_URL } from '../home/links.js';
import MetricRing from '../components/MetricRing.jsx';
import '../styles/freight-progress.css';

const COMPARISON = [
  ['Unclear carrier payout', 'Review your rate and payout before accepting.'],
  ['Hidden broker margins', 'Review the disclosed platform fee separately from any optional payout fee.'],
  ['Freight passed between brokers', 'Submit your offer directly to the shipper.'],
  ['Limited payment options', 'Choose a payout schedule for each load.'],
  ['Separate factoring paperwork', 'Upload documents in the platform.'],
  ['Multiple dispatch contacts', 'Contact one operations team, 24/7.'],
];

const PAYOUTS = [
  { name: 'Standard Pay', time: 'Alternate Thursdays', fee: '0%', net: '$1,000' },
  { name: 'ExpressPay', time: 'Weekly on Thursday', fee: '1.5%', net: '$985' },
  { name: 'SuperFastPay', time: 'Within one banking business day', fee: '3%', net: '$970' },
];

export default function Carriers() {
  useRouteMeta('/carriers');

  return (
    <Layout variant="default">
      <section className="hero sx-hero-carriers">
        <div className="hero-overlay" />
        <div className="hero-glow" />
        <div className="container" style={{ position: 'relative', zIndex: '3' }}>
          <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', padding: '5rem 0' }}>
            <h1>Expedited loads for owner-operators</h1>
            <p className="sx-hero-brief">Quote shipper loads that fit your cargo van, Sprinter van or straight truck.</p>
            <div className="btn-group justify-center">
              <a href={CARRIER_REGISTER_URL} className="btn btn-primary">Create Carrier Account</a>
              <a href="#payment-options" className="btn btn-secondary">See Payout Options</a>
            </div>
          </div>
        </div>
      </section>
      <section id="why-8-percent" className="section sx-scan">
        <div className="container">
          <h2 id="features">Working with Smart Expedite</h2>
          <p>Review your offered rate, applicable platform fee and net compensation in your account.</p>
          <table className="sx-freight-comparison" aria-labelledby="features">
            <thead><tr><th scope="col">What carriers deal with today</th><th scope="col">What Smart Expedite changes</th></tr></thead>
            <tbody>{COMPARISON.map(([problem, solution]) => <tr key={problem}>
              <th scope="row">{problem}</th>
              <td><span className="sx-comparison-arrow" aria-hidden="true">→</span>{solution}</td>
            </tr>)}</tbody>
          </table>
        </div>
      </section>
      <section id="payment-options" className="section sx-scan sx-map-wash">
        <div className="container">
          <h2>Carrier payout options</h2>
          <p>Standard Pay is the default. These examples show what you receive on $1,000 of payable compensation after approved adjustments.</p>
          <div className="grid md-grid-3 gap-5">
            {PAYOUTS.map(plan => <div className="card text-center" key={plan.name}>
              <h3>{plan.name}</h3>
              <p>{plan.time}</p>
              <MetricRing id={'payout-' + plan.name} value={plan.fee} />
              <p>Payout fee</p>
              <strong>You receive {plan.net}</strong>
            </div>)}
          </div>
          <p className="sx-payout-notes">Schedules show when payment is initiated after readiness. Bank settlement can take longer.</p>
          <details><summary>Payment readiness, cutoffs and exceptions</summary>
            <p>Payment readiness requires valid proof of delivery, the load’s required documents, lawful departure, verified payment instructions, any required confirmations and no applicable hold.</p>
            <p>Standard and Express runs close Wednesday at 5 p.m. Central. Amounts ready after cutoff move to the next eligible run. Payment is initiated by 5 p.m. Central on the run date, or the next banking business day for a Federal Reserve holiday. SuperFast Pay has no weekly cutoff.</p>
            <p>Optional fees apply once to the compensation being accelerated. Check the fee and expected initiation date when choosing a plan. Approved compensation cannot be withheld solely because a shipper has not paid. Claims, fraud, damage, missing paperwork and contract violations can affect payment under your accepted carrier agreement.</p>
          </details>
        </div>
      </section>
      <section id="equipment" className="section sx-scan">
        <div className="container">
          <h2>Carrier equipment</h2>
          <p>Confirm load fit and the agreed rate for the specific vehicle before accepting.</p>
          <div className="grid md-grid-2 lg-grid-4 gap-5">
            <div className="scroll-animate">
              <div className="equipment-img-card">
                <img src="/assets/Cargo_van.jpg" alt="Cargo Van" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Cargo Van</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 3,000 lbs • 280 cu ft
                  </p>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="100">
              <div className="equipment-img-card">
                <img src="/assets/Full size Van.jpg" alt="Sprinter Van" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Sprinter Van</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 5,000 lbs • 530 cu ft
                  </p>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="200">
              <div className="equipment-img-card">
                <img src="/assets/16_footer.jpg" alt="16ft Box Truck" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>16' Box Truck</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 7,000 lbs • 800 cu ft
                  </p>
                </div>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="equipment-img-card">
                <img src="/assets/26 on the road.jpg" alt="26ft Box Truck" />{' '}
                <div className="equipment-img-card-body">
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>26' Box Truck</h3>
                  <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1rem' }}>
                    Up to 10,000 lbs • 1,400 cu ft
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="scroll-animate text-center" style={{ marginTop: '2rem' }}>
            <p className="text-muted" style={{ marginBottom: '1rem' }}>
              Have different equipment? We may still have loads for you.
            </p>{' '}
            <Link to="/about#contact-support" className="btn btn-secondary">
              Contact Us About Your Equipment
            </Link>
          </div>
        </div>
      </section>
      <section id="apply" className="section sx-scan">
        <div className="container">
          <h2>Apply as a carrier</h2>
          <DetailList items={[
            ['document', '1. Submit your application', 'Provide your MC/DOT number, vehicle details, insurance certificates and a current W-9.'],
            ['check', '2. Complete verification', 'We check authority, insurance and FMCSA safety status before activation.'],
            ['truck', '3. Quote loads', 'Once approved, review available shipments and offer your rate.'],
          ]} />
          <p>Minimum coverage is $1 million in auto liability and $100,000 in cargo insurance. Specialized freight may require more. Conditional and unsatisfactory safety ratings are ineligible.</p>
          <p>Six months of active authority is normally required. Newer carriers can request individual review.</p>
          <div className="btn-group">
            <a href={CARRIER_REGISTER_URL} className="btn btn-primary">Create Carrier Account</a>
            <a href="mailto:carriers@smartexpedite.com" className="btn btn-secondary">Email Carrier Relations</a>
          </div>
        </div>
      </section>
      <section className="section sx-scan">
        <div className="container">
          <h2>Carrier questions</h2>
          <details><summary>Is there a minimum load commitment?</summary><p>No. Choose the loads that fit your equipment and schedule.</p></details>
          <details><summary>Can I negotiate my offer?</summary><p>Yes. You can discuss the rate with the shipper until an offer is accepted.</p></details>
          <details><summary>How are handoffs verified?</summary><p>A shipment verification code confirms driver identity at pickup and delivery.</p></details>
        </div>
      </section>
    </Layout>
  );
}
