import { Link } from 'react-router-dom';
import { SIGN_IN_URL } from '../home/links.js';
import { useContactForm } from '../hooks/useContactForm.js';

export default function ContactSupport() {
  useContactForm();

  return (
    <section id="contact-support" className="section sx-contact-support sx-photo-wash" aria-labelledby="contact-support-title">
      <div className="container">
        <div className="text-center sx-contact-intro">
          <h2 id="contact-support-title">Contact &amp; Support</h2>
          <p>Shippers with time-critical freight and carriers looking for direct loads can reach the team here. 24/7 dispatch support is built into everything we do.</p>
        </div>
        <div className="grid lg-grid-2 gap-6" style={{ alignItems: 'stretch' }}>
          <div
            className="scroll-animate fade-right"
            data-delay="200"
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <div className="card-glass" style={{ padding: '1.75rem', marginBottom: '1rem' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>Direct Contact</h3>
              <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.75rem' }}>
                Need immediate assistance? Reach us directly.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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
              </div>
              <div style={{ height: '1px', background: 'var(--surface-2)', margin: '1.25rem 0' }} />
              <h3 style={{ marginBottom: '0.875rem' }}>Quick Links</h3>
              <div className="grid md-grid-2 gap-3">
                <Link
                  to="/shippers"
                  className="btn btn-secondary"
                  style={{ padding: '0.75rem 1rem', fontSize: '12px' }}
                >
                  For Shippers
                </Link>{' '}
                <Link
                  to="/carriers"
                  className="btn btn-secondary"
                  style={{ padding: '0.75rem 1rem', fontSize: '12px' }}
                >
                  For Carriers
                </Link>{' '}
                <Link
                  to="/#quote"
                  className="btn btn-secondary"
                  style={{ padding: '0.75rem 1rem', fontSize: '12px' }}
                >
                  Get a Quote
                </Link>{' '}
                <a
                  href={SIGN_IN_URL}
                  className="btn btn-secondary"
                  style={{ padding: '0.75rem 1rem', fontSize: '12px' }}
                >
                  Account Login
                </a>
              </div>
            </div>
            <div className="card" style={{ padding: '1.25rem' }}>
              <strong style={{ color: 'var(--ink-strong)', display: 'block', marginBottom: '0.5rem' }}>Response Times</strong>{' '}
              <p className="text-muted" style={{ fontSize: '14px', marginBottom: '0.375rem' }}>
                Standard inquiries: Within 2 hours during business hours
              </p>
              <p className="text-muted" style={{ fontSize: '14px' }}>
                Urgent freight: Within 30 minutes, 24/7
              </p>
            </div>
          </div>
          <div className="scroll-animate fade-left" style={{ height: '100%' }}>
            <div
              className="card-glass"
              style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}
            >
              <h3 style={{ marginBottom: '0.5rem' }}>Send Us a Message</h3>
              <p className="text-muted" style={{ fontSize: '14px', marginBottom: '1.5rem' }}>
                Share your requirements and we'll respond within 2 hours during business hours, or immediately for
                urgent freight needs.
              </p>
              <form id="contact-form" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="form-group">
                  <label className="form-label">I am a... *</label>{' '}
                  <div className="role-radio-group" role="radiogroup" aria-label="I am a">
                    <label className="role-radio">
                      <input type="radio" name="role" value="Shipper" required defaultChecked /> <span>Shipper</span>
                    </label>{' '}
                    <label className="role-radio">
                      <input type="radio" name="role" value="Carrier" /> <span>Carrier</span>
                    </label>{' '}
                    <label className="role-radio">
                      <input type="radio" name="role" value="Other / Just have a question" />{' '}
                      <span>Other / Just have a question</span>
                    </label>
                  </div>
                </div>
                <div className="grid md-grid-2 gap-4">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-firstName">First Name *</label>{' '}
                    <input type="text" id="contact-firstName" name="firstName" className="form-input" placeholder="John" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-lastName">Last Name *</label>{' '}
                    <input type="text" id="contact-lastName" name="lastName" className="form-input" placeholder="Smith" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-company">Company Name</label>{' '}
                  <input type="text" id="contact-company" name="company" className="form-input" placeholder="Acme Manufacturing" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address *</label>{' '}
                  <input type="email" id="contact-email" name="email" className="form-input" placeholder="john@company.com" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-phone">Phone Number *</label>{' '}
                  <input type="tel" id="contact-phone" name="phone" className="form-input" placeholder="(555) 123-4567" required />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">How Can We Help? *</label>{' '}
                  <textarea
                    id="contact-message" name="message"
                    className="form-textarea"
                    placeholder="Tell us about your freight needs..."
                    required
                    style={{ minHeight: '120px' }}
                  />
                </div>
                <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true">
                  <input type="text" name="website" tabIndex="-1" autoComplete="off" />
                </div>
                <div className="form-group" style={{ marginTop: '0.5rem' }}>
                  <label
                    className="form-checkbox"
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', cursor: 'pointer' }}
                  >
                    <input type="checkbox" name="acceptTerms" required style={{ marginTop: '3px' }} />{' '}
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      I agree to the{' '}
                      <Link
                        to="/terms"
                        target="_blank"
                        style={{ color: 'var(--emerald-light)', textDecoration: 'underline' }}
                      >
                        {'Terms & Conditions'}
                      </Link>{' '}
                      and{' '}
                      <Link
                        to="/privacy"
                        target="_blank"
                        style={{ color: 'var(--emerald-light)', textDecoration: 'underline' }}
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                </div>
                <div className="form-group" id="captcha-group">
                  <label className="form-label" id="captcha-question" htmlFor="contact-captcha-answer">
                    Loading verification...
                  </label>{' '}
                  <input
                    type="text"
                    id="contact-captcha-answer" name="captchaAnswer"
                    className="form-input"
                    placeholder="Your answer"
                    required
                    autoComplete="off"
                    inputMode="numeric"
                    style={{ maxWidth: '200px' }}
                  />
                  <input type="hidden" name="captchaToken" id="captcha-token" />
                </div>
                <div id="form-status" />{' '}
                <button
                  type="submit"
                  id="contact-submit"
                  className="btn btn-primary w-full"
                  style={{ marginTop: '0.5rem' }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
