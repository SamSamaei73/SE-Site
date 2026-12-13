import { Link } from 'react-router-dom';
import { SIGN_IN_URL } from '../home/links.js';
import LinkedInLink from './LinkedInLink.jsx';

export default function ContactSupport() {
  return (
    <section id="contact-support" className="section sx-contact-support sx-photo-wash" aria-labelledby="contact-support-title">
      <div className="container">
        <div className="text-center sx-contact-intro">
          <h2 id="contact-support-title">Contact &amp; Dispate</h2>
        </div>
        <div className="card-glass sx-contact-card">
          <div className="sx-contact-details">
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="card-icon" style={{ width: '48px', height: '48px', flexShrink: '0' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Phone</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  {/* Number published in the approved Terms, Privacy and Messaging pages. */}
                  <a href="tel:+13313007200" className="text-emerald">
                    (331) 300-7200
                  </a>
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="card-icon" style={{ width: '48px', height: '48px', flexShrink: '0' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />{' '}
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Email</h3>
                <p>
                  <a href="mailto:support@smartexpedite.com" className="text-emerald">
                    support@smartexpedite.com
                  </a>
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="card-icon" style={{ width: '48px', height: '48px', flexShrink: '0' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" /> <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <div>
                <h3 style={{ marginBottom: '0.25rem' }}>Hours</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Dispatch: 24/7/365
                  <br />
                  Sales: Mon–Fri 8am–6pm CT
                </p>
              </div>
            </div>
            <div className="sx-contact-social">
              <LinkedInLink iconClassName="card-icon">
                <div>
                  <h3>LinkedIn</h3>
                  <p className="text-emerald">Smart Expedite Inc.</p>
                </div>
              </LinkedInLink>
            </div>
          </div>
          <nav className="sx-contact-quick" aria-label="Contact quick links">
            <h3>Quick Links</h3>
            <div className="btn-group">
              <Link to="/shippers">For Shippers</Link><Link to="/carriers">For Carriers</Link>
              <Link to="/about#reviews">Reviews</Link><Link to="/#quote">Check Route & Availability</Link><a href={SIGN_IN_URL}>Account Login</a>
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
