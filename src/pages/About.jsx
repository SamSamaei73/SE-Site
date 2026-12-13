import { Link } from 'react-router-dom';
import DetailList from '../components/DetailList.jsx';
import LeadershipGallery from '../components/LeadershipGallery.jsx';
import WebsiteReviews from '../components/WebsiteReviews.jsx';
import ContactSupport from '../components/ContactSupport.jsx';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

export default function About() {
  useRouteMeta('/about');

  return (
    <Layout variant="default">
      <section className="pt-hero">
        <div className="container text-center">
          <h1>Built by a carrier, for shippers and carriers</h1>
          <p className="sx-hero-brief">Smart Expedite connects businesses moving time-critical freight with verified cargo van and straight truck carriers.</p>
        </div>
      </section>
      <section className="section sx-scan">
        <div className="container">
          <div className="about-manifesto">
            <h2 className="about-manifesto-quote">You see what <span className="em">the truck</span> gets paid</h2>
            <p className="about-manifesto-caption">Each offer shows the carrier rate and service fee separately. Our operations team supports the shipment from pickup through delivery.</p>
          </div>
        </div>
      </section>
      <LeadershipGallery />
      <section className="section sx-scan">
        <div className="container">
          <p className="section-label">Our Mission</p>
          <h2>Modernize expedited freight with transparency, reliability, and respect</h2>
          <p>We believe freight should be handled with discipline, clarity, and respect for reality. Too many systems create confusion through layers of markup and misalignment.</p>
        </div>
      </section>
      <section className="section sx-scan">
        <div className="container">
          <p className="section-label">Core Values</p>
          <h2>What We Stand For</h2>
          <DetailList items={[
            ['document', 'Radical Transparency', 'Each offer shows the carrier rate and the service fee.'],
            ['route', 'Execution Discipline', 'Time-critical freight demands accountability. We track, communicate, and support every shipment from booking to delivery.'],
            ['truck', 'Carrier Respect', 'Carriers are essential partners, not expendable commodities.'],
          ]} />
        </div>
      </section>
      <section id="broker-authority" className="section sx-scan">
        <div className="container">
          <h2>Verify our broker authority</h2>
          <p>Smart Expedite Inc. · USDOT 4532184 · MC-1797232</p>
          <div className="btn-group">
            <a className="sx-text-link" href="https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&amp;query_type=queryCarrierSnapshot&amp;query_param=USDOT&amp;query_string=4532184">FMCSA company snapshot</a>
            <Link className="sx-text-link" to="/#verification">Chain of custody controls</Link>
            <Link className="sx-text-link" to="/terms#terms-of-service-8-cargo-claims">Cargo claims</Link>
          </div>
        </div>
      </section>
      <section className="section sx-scan">
        <div className="container">
          <p className="section-label">The Smart Expedite Promise</p>
          <h2>What You Can Expect</h2>
          <DetailList items={[
            ['box', 'For Shippers', <Link to="/shippers#process">From Quote to Delivery</Link>],
            ['truck', 'For Carriers', <Link to="/carriers#payment-options">SuperFast Pay and ExpressPay options</Link>],
            ['route', 'For Everyone', 'A freight platform built on trust, technology, and the belief that expedited logistics can be better for everyone involved.'],
          ]} />
        </div>
      </section>
      <WebsiteReviews />
      <ContactSupport />
      <section className="section sx-scan"><div className="container">
        <h2>Experience Freight Done Right</h2>
        <p>Whether you're shipping time-critical cargo or hauling expedited loads, we're here to make it better.</p>
        <div className="btn-group"><Link to="/#quote" className="btn btn-primary">Check Route & Availability</Link><a href="#contact-support" className="btn btn-secondary">Contact Us</a></div>
      </div></section>
    </Layout>
  );
}
