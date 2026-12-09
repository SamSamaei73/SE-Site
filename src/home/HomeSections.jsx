import { Link } from 'react-router-dom';
import VehicleCarousel from './VehicleCarousel.jsx';

/*
 * The homepage's business content, taken from the original smartexpedite.com homepage
 * (index.html and the equipment data in js/main.js) and trimmed to what the audit
 * handoff allows (HOME-02, CLAIM-01, CLAIM-02): no fee percentage until Finance approves,
 * no broker mark-up comparisons, no weekly-check, coverage, 24/7 or re-brokering claims.
 *
 * Sections inside the journey are wide panels on one side of the page; the road runs in
 * the lane on the other side (`data-side` is where the panel sits, see SceneLayers).
 */

const EQUIPMENT = [
  { id: 'van-low-roof', group: 'Cargo vans', title: 'Cargo Van, Low Roof', floor: 'Cargo floor length 126 in, about 2.5 standard pallets', payload: 'About 2,600 lb payload' },
  { id: 'van-high-roof', group: 'Cargo vans', title: 'Cargo Van, High Roof', floor: 'Cargo floor length 144 in, 3 standard pallets', payload: 'About 4,000 lb payload' },
  { id: 'van-extended', group: 'Cargo vans', title: 'Extended Sprinter Van', floor: 'Cargo floor length 170 in, 4 standard pallets', payload: 'About 4,500 lb payload' },
  { id: 'truck-small', group: 'Straight trucks', title: 'Straight Truck, 12 to 16 ft', floor: '6 to 8 standard pallets', payload: 'About 5,000 lb payload' },
  { id: 'truck-medium', group: 'Straight trucks', title: 'Straight Truck, 17 to 20 ft', floor: '8 to 10 standard pallets', payload: 'About 7,000 lb payload' },
  { id: 'truck-large', group: 'Straight trucks', title: 'Straight Truck, 20 to 26 ft', floor: '10 to 14 standard pallets', payload: 'Up to about 10,000 lb payload' },
];

const SERVICES = [
  { title: 'Same-Day and Next-Day', body: 'Expedited freight with verified pickup windows.', icon: 'M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { title: 'Emergency and Recovery', body: "Critical shipments when downtime isn't an option.", icon: 'M12 9v4m0 4h.01M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z' },
  { title: 'JIT and Line-Down', body: 'Just-in-time deliveries that keep production moving.', icon: 'M3 21h18M5 21V9l5 3V9l5 3V5h4v16' },
  { title: 'AOG and Critical Parts', body: 'Aircraft-on-ground and mission-critical components, moved by road.', icon: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z' },
];

const CUSTODY = [
  { title: 'Shipment accepted', body: 'A carrier accepts the load and the custody record starts.' },
  { title: 'Code generated', body: 'The system creates a verification code for this shipment.' },
  { title: 'Pickup verified', body: "The code confirms the carrier's identity at pickup." },
  { title: 'Delivery confirmed', body: 'The same check confirms identity again at delivery.' },
];

const INDUSTRIES = ['Manufacturing', 'Automotive', 'Aerospace', 'Medical equipment and supplies', 'Freight forwarding'];

function Icon({ d }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Sections the road runs beside, inside the journey. */
export function JourneySections() {
  return (
    <>
      {/* Pricing transparency and the commercial model */}
      <section id="pricing" className="sx-sec" aria-labelledby="pricing-title">
        <div className="sx-wrap">
          <div className="sx-panel is-left sx-pricing" data-pin="Request carrier offers" data-route-stage data-side="left" data-solid>
            <div className="sx-pricing-copy">
              <p className="sx-eyebrow">Pricing transparency</p>
              <h2 id="pricing-title" className="sx-h2">You see what the truck gets paid</h2>
              <p>Every offer lists the carrier's rate and our service fee on separate lines, so you can see where each dollar goes before you book.</p>
              <p>Rates are structured to support reliable execution. Service fees are disclosed, and pricing reflects the real costs of verification, oversight and time-critical coordination. There are no hidden broker spreads and no add-on adjustments.</p>
              <Link className="sx-text-link" to="/shippers#rate-factors">What affects a rate</Link>
            </div>
            {/* A labelled breakdown of how an offer is shown, without amounts. */}
            <figure className="sx-breakdown" aria-labelledby="breakdown-cap">
              <figcaption id="breakdown-cap" className="sx-breakdown-cap">How an offer is shown</figcaption>
              <dl>
                <div><dt>Carrier rate</dt><dd>Paid to the carrier moving your freight</dd></div>
                <div><dt>Service fee</dt><dd>Smart Expedite, shown as its own line</dd></div>
                <div className="is-total"><dt>Total</dt><dd>Review your charges before you book</dd></div>
              </dl>
            </figure>
          </div>
        </div>
      </section>

      {/* Operating approach */}
      <section id="operations" className="sx-sec" aria-labelledby="operations-title">
        <div className="sx-wrap">
          <div className="sx-panel is-right sx-ops" data-pin="Select carrier" data-route-stage data-side="right" data-solid>
            <p className="sx-eyebrow">How we operate</p>
            <h2 id="operations-title" className="sx-h2">Execution over volume</h2>
            <p className="sx-sec-lede">Technology supports visibility and verification, while human oversight stays central to managing exceptions, communication and handoffs.</p>
            <ul className="sx-ops-list">
              <li><h3>Controlled carrier access</h3><p>Carrier access is controlled rather than crowdsourced.</p></li>
              <li><h3>Defined procedures</h3><p>Each shipment follows defined procedures designed to reduce misidentification, unauthorized substitutions and execution drift.</p></li>
              <li><h3>One chain of custody</h3><p>One verified truck, one verified driver, one direct chain of custody.</p></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Equipment gallery (the original homepage carousel) */}
      <section id="equipment" className="sx-sec" aria-labelledby="equipment-title">
        <div className="sx-wrap">
          <div className="sx-panel is-left sx-equipment" data-pin="Pickup" data-route-stage data-side="left" data-solid>
            <div className="sx-sec-head">
              <h2 id="equipment-title" className="sx-h2">Marketplace vehicle options</h2>
              <p className="sx-sec-lede">Request carrier offers for the van or straight truck that fits your freight.</p>
            </div>
            <VehicleCarousel vehicles={EQUIPMENT} />
            <p className="sx-note">Payload and pallet counts are approximate. Confirm the fit with the carrier’s offer.</p>
            <Link className="sx-text-link sx-equipment-more" to="/services#equipment">Vans and straight trucks in detail</Link>
          </div>
        </div>
      </section>

      {/* Time-critical services */}
      <section id="services" className="sx-sec" aria-labelledby="services-title">
        <div className="sx-wrap">
          <div className="sx-panel is-right sx-services" data-pin="In transit" data-route-stage data-side="right" data-solid>
            <p className="sx-eyebrow">Core execution focus</p>
            <h2 id="services-title" className="sx-h2">When timing, accuracy and verification matter</h2>
            <p className="sx-sec-lede">Smart Expedite specializes in shipments where precision is non-negotiable.</p>
            <ul className="sx-service-grid">
              {SERVICES.map(s => (
                <li key={s.title}>
                  <span className="sx-service-icon"><Icon d={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ul>
            <Link className="sx-text-link" to="/services#time-critical">All time-critical services</Link>
          </div>
        </div>
      </section>

      {/* Handover and identity verification */}
      <section id="verification" className="sx-sec" aria-labelledby="verification-title">
        <div className="sx-wrap">
          <div className="sx-panel is-left sx-custody" data-route-stage data-side="left" data-solid>
            <p className="sx-eyebrow">Security and verification</p>
            <h2 id="verification-title" className="sx-h2">Chain of custody controls</h2>
            <p className="sx-sec-lede">Two-step controls at the handoff points. After a shipment is accepted, the system generates a verification code that confirms the carrier's identity at both pickup and delivery. The controls are built into the operational workflow, not added afterwards.</p>
            <ol className="sx-custody-steps">
              {CUSTODY.map((c, i) => (
                <li key={c.title}>
                  <span className="sx-step-num" aria-hidden="true">{i + 1}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </li>
              ))}
            </ol>
            <Link className="sx-text-link" to="/shippers#process">See the full shipment process</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Sections after the delivery scene, on calm surfaces. */
export function AfterSections() {
  return (
    <>
      <section id="industries" className="sx-band sx-industries" aria-labelledby="industries-title">
        <div className="sx-wrap sx-industries-inner">
          <div>
            <p className="sx-eyebrow">Who we serve</p>
            <h2 id="industries-title" className="sx-h2">Built for time-sensitive operations</h2>
            <p className="sx-sec-lede">Smart Expedite works with organizations in time-sensitive environments: teams that value predictability, communication and control over the lowest spot price.</p>
          </div>
          <ul className="sx-industry-list">
            {INDUSTRIES.map(i => <li key={i}>{i}</li>)}
          </ul>
        </div>
      </section>

    </>
  );
}
