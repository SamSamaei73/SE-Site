import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

import { LiquidMetalButton } from '@/components/ui/liquid-metal-button';
import CarrierBenefits from '../components/CarrierBenefits.jsx';
import ComparisonCard from '@/components/ui/card-21';
import VitraPricing from '@/components/ui/vitra-glass-pricing';
import DetailList from '../components/DetailList.jsx';
import { CARRIER_REGISTER_URL } from '../home/links.js';
import '../styles/freight-progress.css';

// Carrier Operating Agreement v14, §§5.1–5.5. Net examples use $1,000 payable
// after approved adjustments and before the optional accelerated-payment fee.
const PAYOUTS = [
  {
    name: 'Standard Pay', schedule: 'Biweekly Thursday runs', fee: '0%', net: '$1,000',
    terms: ['Default plan at booking', 'Every other Thursday from September 24, 2026', 'Payment Ready cutoff: Wednesday at 5 p.m. Central'],
  },
  {
    name: 'SuperFast Pay', schedule: 'Within one Business Day', fee: '3%', net: '$970', featured: true,
    terms: ['Initiated after completed drop-off and approval', 'No weekly cutoff', 'Weekends and Federal Reserve banking holidays excluded'],
  },
  {
    name: 'ExpressPay', schedule: 'Weekly Thursday runs', fee: '1.5%', net: '$985',
    terms: ['Optional election at booking', 'Payment initiated every eligible Thursday', 'Payment Ready cutoff: Wednesday at 5 p.m. Central'],
  },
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
          <CarrierBenefits />
          <ComparisonCard />
        </div>
      </section>
      <section className="section sx-scan"><div className="container">
        <h2>Factoring Headaches vs. Simple Smart Expedite Pay</h2>
        <table className="sx-freight-comparison">
          <thead><tr><th scope="col">Traditional Factoring</th><th scope="col">Smart Expedite</th></tr></thead>
          <tbody>
            <tr><th scope="row">You send invoices manually</th><td>Paperwork stays in the platform</td></tr>
            <tr><th scope="row">Customer collection</th><td>We handle customer collection</td></tr>
          </tbody>
        </table>
        <a className="sx-text-link" href="#payment-options">See Payout Options</a>
      </div></section>
      <section id="equipment" className="section sx-scan sx-carrier-equipment lm-chrome">
        <div className="container">
          <p className="section-label">Equipment We Need</p>
          <h2>We Need Your<br />Equipment</h2>
          <p>From cargo vans to 26-foot box trucks, we have high-paying loads for all expedited equipment types.</p>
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
            <LiquidMetalButton to="/about#contact-support" label="Contact Us About Your Equipment" />
          </div>
        </div>
      </section>
      <section id="requirements" className="section sx-scan">
        <div className="container">
          <h2>What You Need to Join</h2>
          <p>Minimum coverage is $1 million in auto liability and $100,000 in cargo insurance. Specialized freight may require more. Conditional and unsatisfactory safety ratings are ineligible.</p>
          <p>Six months of active authority is normally required. Newer carriers can request individual review.</p>
          <p>Have your MC/DOT number, equipment details, insurance certificates and current W-9 ready.</p>
        </div>
      </section>
      <section id="payment-options" className="section sx-scan sx-map-wash" aria-labelledby="payout-heading">
        <div className="container">
          <div className="sx-payout-intro text-center">
            <p className="section-label">Payment Options</p>
            <h2 id="payout-heading">Get Paid <span className="text-emerald">Your Way</span></h2>
            <p>Choose a payment plan for each load at booking. Review the fee and expected initiation date before confirming.
              Contact Support to request a later change.</p>
          </div>
          <VitraPricing payouts={PAYOUTS} applicationUrl={CARRIER_REGISTER_URL} />
          <div className="grid md-grid-3 gap-5 sx-payout-terms">
            <div className="card"><h3>Thursday runs</h3>
              <p>If an amount misses the Wednesday cutoff, it moves to the next eligible run for that plan.
                Smart Expedite initiates payment by 5 p.m. Central on the run date. A Federal Reserve banking holiday
                moves initiation to the next Business Day. The original cutoff and recurring cycle stay the same.</p>
            </div>
            <div className="card"><h3>When a load is Payment Ready</h3>
              <p>Smart Expedite must receive a complete, valid signed proof of delivery and the required load documents.
                The Good to Go or lawful departure condition must be met, payment instructions verified, and any reasonably
                required shipper, customer, consignee or other third-party approval received. No documented hold may
                apply to the amount. Routine internal review does not restart the clock.</p>
            </div>
            <div className="card"><h3>When funds reach your bank</h3>
              <p>The schedule tells you when Smart Expedite sends a valid payment instruction.
                Posting depends on the payment method, provider and bank. Business Days exclude weekends and
                Federal Reserve banking holidays.</p>
            </div>
          </div>
          <details><summary>Payment fees, holds and exceptions</summary>
            <p>The optional fee applies once to each dollar accelerated. A later installment incurs a fee only on newly
              payable compensation. The platform shows the calculation and net amount.</p>
            <p>Earned, undisputed amounts remain payable. Payment for completed transportation does not depend on
              shipper payment. Truck ordered but not used (TONU) has a separate shipper-recovery condition. A documented
              cargo claim, damage, suspected fraud, missing paperwork or material breach can affect the amount held.</p>
            <p>If Smart Expedite is responsible for a delay of more than two Business Days beyond the applicable
              accelerated-payment deadline, it refunds or credits the accelerated-payment fee. Incomplete documents,
              reasonably required third-party approval, valid holds, and banking or provider issues outside
              Smart Expedite’s reasonable control are excluded.</p>
          </details>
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
          <div className="btn-group">
            <a href={CARRIER_REGISTER_URL} className="btn btn-primary">Create Carrier Account</a>
            <a href="mailto:carriers@smartexpedite.com" className="btn btn-secondary">Email Carrier Relations</a>
          </div>
        </div>
      </section>
      <section className="section sx-scan">
        <div className="container">
          <h2>Carrier questions</h2>
          <details><summary>How does pricing and bidding work?</summary><p>Review the shipment and submit your proposed rate. The shipper compares offers before selecting a carrier.</p></details>
          <details><summary>Do I still need a factoring company?</summary><p>No separate factoring submission. Upload the required documents and <a href="#payment-options">review payment readiness, cutoffs and exceptions</a>.</p></details>
          <details><summary>What if I'm a newer carrier with less than 6 months authority?</summary><p>We evaluate newer carriers on a case-by-case basis. <Link to="/about#contact-support">Contact carrier relations</Link> to discuss your situation.</p></details>
          <details><summary>How does SuperFast Pay work exactly?</summary><p>After completed drop-off and approval, Smart Expedite initiates payment within one Business Day. <a href="#payment-options">Review the fee, readiness requirements and bank posting details.</a></p></details>
          <details><summary>What equipment and load types do you support?</summary><p>Typical freight is time-critical: same-day and next-day expedite, JIT and line-down manufacturing runs, AOG and critical parts, and emergency recovery. <a href="#equipment">See carrier equipment.</a></p></details>
          <details><summary>What support is available if I have issues on the road?</summary><p><Link to="/about#contact-support">Contact operations</Link> for help with routing questions or delivery issues.</p></details>
          <details><summary>What are the insurance and authority requirements to join?</summary><p><a href="#requirements">Review the application requirements</a> before applying.</p></details>
          <details><summary>Is there a minimum load commitment?</summary><p>No. Choose the loads that fit your equipment and schedule.</p></details>
          <details><summary>Can I negotiate my offer?</summary><p>Yes. You can discuss the rate with the shipper until an offer is accepted.</p></details>
          <details><summary>How are handoffs verified?</summary><p>A shipment verification code confirms driver identity at pickup and delivery.</p></details>
        </div>
      </section>
      <section className="section sx-scan"><div className="container">
        <h2>Ready to Start Hauling?</h2>
        <p>Carrier onboarding includes MC/DOT verification, insurance, equipment, and lane preferences.</p>
        <div className="btn-group">
          <a href={CARRIER_REGISTER_URL} className="btn btn-primary">Create Carrier Account</a>
          <Link to="/about#contact-support" className="btn btn-secondary">Contact Us</Link>
        </div>
      </div></section>
    </Layout>
  );
}
