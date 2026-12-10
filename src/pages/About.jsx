import LeadershipGallery from '../components/LeadershipGallery.jsx';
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
      <ContactSupport />
    </Layout>
  );
}
