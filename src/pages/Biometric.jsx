import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import LegalToc from '../components/LegalToc.jsx';
import pageCss from '../styles/Biometric.css?raw';

export default function Biometric() {
  useRouteMeta('/biometric');

  return (
    <Layout variant="app">
      <style>{pageCss}</style>
      <section className="pt-hero" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <div className="text-center">
            <h1>Biometric Information Policy</h1>
            <p className="sx-hero-brief">How biometric identifiers are handled, if and when a covered feature is used.</p>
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
              <p>Version 2</p>
              <p>Illinois C-Corporation | FMCSA Broker MC-1797232-B | USDOT 4532184</p>
            </div>
            <div className="legal-notice">
              <p>
                Smart Expedite does not obtain permission to create biometric identifiers or information merely by
                receiving a photo or identity document. Any covered collection requires specific prior written notice
                and a written release.
              </p>
            </div>
            <h2 id="biometric-information-policy" className="legal-section-title">
              Biometric Information Policy
            </h2>
            <nav className="sx-jump" aria-label="Biometric policy sections">
              <a href="#biometric-collection">Collection</a><a href="#biometric-use">Use</a>
              <a href="#biometric-destruction">Destruction</a><a href="#biometric-questions">Questions</a>
            </nav>
            <p id="biometric-collection">
              Smart Expedite does not obtain permission to create biometric identifiers or information merely by
              receiving a photo or identity document. Device-local biometric unlocking, where Smart Expedite receives
              only an authentication result and no template, is distinct. If a separately disclosed verification feature
              collects a legally covered face-geometry, fingerprint, voiceprint or other biometric
              identifier/information, Smart Expedite first gives written notice of the specific collection, purpose and
              length of term and obtains the individual’s written release as required by law.
            </p>
            <p id="biometric-use">
              Biometric information is used only for the specifically disclosed verification purpose and is protected
              with reasonable care at least as protective as that used for other confidential sensitive information.
              Smart Expedite will not sell, lease, trade or otherwise profit from a person’s biometric identifiers or
              information. Disclosure occurs only with legally sufficient permission, to complete a financial
              transaction requested/authorized by the subject where the statute permits, as required by law, or under a
              valid warrant or subpoena, as applicable. Ordinary marketing, model-development or general
              product-improvement interests do not authorize biometric reuse.
            </p>
            <p id="biometric-destruction">
              Smart Expedite and its providers permanently destroy covered biometric information when the initial
              purpose has been satisfied or within three years after the individual’s last interaction with Smart
              Expedite, whichever occurs first, unless a valid warrant or subpoena permits an exception under the
              applicable law. A general contract-retention schedule, an unspecified legal hold or continued usefulness
              does not extend this statutory ceiling. The approved feature schedule may require earlier deletion.
              Providers must supply evidence of destruction and apply the same limit to templates, derived biometric
              representations and backups. Minimum nonbiometric proof of notice, release and destruction may be retained
              under the separate compliance-evidence schedule. That record must not contain a face/voice/fingerprint
              template, reconstructable biometric representation or source biometric payload. A general
              backup-expiration period cannot extend the applicable biometric destruction deadline.
            </p>
            <p id="biometric-questions">
              Questions: <a href="mailto:support@smartexpedite.com">support@smartexpedite.com</a>. Read the general <Link to="/privacy">Privacy Policy</Link> for additional contact information
              and privacy rights.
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
                <Link to="/messaging">Messaging Information</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
