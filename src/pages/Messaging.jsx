import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import LegalToc from '../components/LegalToc.jsx';
import pageCss from '../styles/Messaging.css?raw';

export default function Messaging() {
  useRouteMeta('/messaging');

  return (
    <Layout variant="app">
      <style>{pageCss}</style>
      <section className="pt-hero" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <div className="text-center">
            <h1>Messaging Information</h1>
            <p className="sx-hero-brief">Operational and optional marketing text messages, and how to control them.</p>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: '5rem' }}>
        <div className="sx-legal-layout">
          <LegalToc />
          <div className="legal-content">
            <div className="legal-meta">
              <p>
                <strong>SMART EXPEDITE INC.</strong>
              </p>
              <p>
                <em>Technology-First Freight Platform</em>
              </p>
              <p>Illinois C-Corporation | FMCSA Broker MC-1797232-B | USDOT 4532184</p>
            </div>
            <div className="legal-notice">
              <p>
                <strong>Reading this information does not enroll you.</strong> The applicable sender, number, channels
                and terms are shown before enrollment. Reply STOP to stop consent-based automated texts. Reply HELP, or
                contact support, for assistance.
              </p>
            </div>
            <h2 id="smart-expedite-messaging-information" className="legal-section-title">
              Smart Expedite Messaging Information
            </h2>
            <p>
              Smart Expedite offers operational messages about your account and shipments when you enroll. Message
              frequency varies with your activity. Message and data rates may apply. Optional marketing uses a separate
              choice; you need not consent to marketing to purchase services.
            </p>
            <p>
              Reply STOP to stop consent-based automated texts, or contact Support with another clear request. Reply
              HELP or contact <a href="mailto:support@smartexpedite.com">support@smartexpedite.com</a> or <a href="tel:+13313007200">(331) 300-7200</a> for assistance. Alternative operational
              contact is available through the App or Support. See the <Link to="/privacy">Privacy Policy</Link> and the specific enrollment notice
              for information use and your consent choices.
            </p>
            <p>
              Reading this information does not enroll you. The applicable sender, number, channels and terms are shown
              before enrollment.
            </p>
            <div className="legal-footer">
              <p className="legal-updated">
                Questions about this document? Contact{' '}
                <a href="mailto:legal@smartexpedite.com" className="text-emerald">
                  legal@smartexpedite.com
                </a>
                .
              </p>
              <p className="legal-crosslinks">
                <Link to="/terms">Terms of Service</Link>
                <Link to="/privacy">Privacy Policy</Link>
                <Link to="/biometric">Biometric Information Policy</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
