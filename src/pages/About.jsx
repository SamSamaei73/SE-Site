import { Link } from 'react-router-dom';
import ContactSupport from '../components/ContactSupport.jsx';
import Layout from '../components/Layout.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';

export default function About() {
  useRouteMeta('/about');

  return (
    <Layout variant="default">
      <section className="pt-hero" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label" style={{ color: 'var(--muted-foreground)' }}>
                About Smart Expedite
              </p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h1>
                Built by a Carrier,
                <br />
                <span className="text-emerald">for Shippers and Carriers</span>
              </h1>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '75ch', margin: '0 auto' }}>
                Smart Expedite wasn't born in a boardroom. It was born from real expedited freight execution—where
                details change, docks delay, and someone must still deliver correctly.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: '5rem' }}>
        <div className="container">
          <div className="scroll-animate scale">
            <div className="about-manifesto">
              <span className="about-manifesto-label">Our Standard</span>{' '}
              <p className="about-manifesto-quote">
                "You see what <span className="em">the truck</span> gets paid"
              </p>
              <p className="about-manifesto-caption">
                Full pricing transparency. A flat 8% fee, no hidden broker spreads, no mystery markups — the difference
                traditional brokers structurally cannot offer.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: '5rem' }}>
        <div className="container">
          <div className="scroll-animate scale">
            <div className="card-glass" style={{ padding: '2rem 2.75rem' }}>
              <div
                className="about-profile-layout"
                style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', alignItems: 'flex-start' }}
              >
                <img
                  src="/assets/Founder.jpg"
                  alt="Kourosh Eshman"
                  style={{
                    width: '200px',
                    height: '200px',
                    borderRadius: '1rem',
                    objectFit: 'cover',
                    border: '3px solid rgba(29, 122, 51, 0.3)',
                    flexShrink: '0',
                  }}
                />{' '}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <h2 data-size="h3" style={{ fontSize: '1.5rem' }}>Kourosh Eshman</h2>{' '}
                    <a
                      href="https://www.linkedin.com/in/kourosh-eshman-522235b0/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: 'rgba(10,102,194,0.15)',
                        border: '1px solid rgba(10,102,194,0.3)',
                        color: '#0A66C2',
                        transition: 'all 0.2s',
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </div>
                  <p className="text-emerald" style={{ fontWeight: '700', marginBottom: '1rem' }}>
                    {'Founder & CEO'}
                  </p>
                  <p style={{ fontStyle: 'italic', marginBottom: '1.25rem' }}>
                    "This company wasn't born in a boardroom—it was born on the road."
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '15px' }}>
                    <p>
                      Before starting Smart Expedite, I spent years as an independent carrier in the expedited freight
                      industry. I experienced firsthand the frustrations that plague both carriers and shippers: hidden
                      broker spreads that squeeze carrier margins, loads that get double-brokered to unknown parties,
                      and "dispatch support" that disappears the moment you sign the rate confirmation.
                    </p>
                    <p>
                      I saw how the traditional brokerage model creates misaligned incentives. When brokers profit from
                      information asymmetry—buying low from carriers and selling high to shippers while hiding the
                      spread—everyone except the middleman loses. Carriers get squeezed on rates while shippers overpay
                      for unreliable service.
                    </p>
                    <p>
                      Smart Expedite exists to fix this. We built a technology platform that connects shippers directly
                      with vetted carriers, shows transparent pricing on both sides, and provides real dispatch support
                      that stays engaged throughout the shipment lifecycle. Our dual 8% commission model creates
                      alignment—both parties see fair, disclosed fees rather than hidden markups.
                    </p>
                    <p>
                      The long-term vision is a direct carrier network with modern tools, real-time visibility, and
                      enterprise-grade execution standards—serving manufacturing and time-critical operations without
                      the broker games. We're building the platform I wished existed when I was running freight.
                    </p>
                  </div>
                  <div className="btn-group" style={{ marginTop: '1.75rem' }}>
                    <Link to="/about#contact-support" className="btn btn-outline-emerald">
                      Contact Us
                    </Link>{' '}
                    <Link to="/shippers" className="btn btn-secondary">
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: '5rem' }}>
        <div className="container">
          <div className="scroll-animate scale">
            <div className="card-glass" style={{ padding: '2rem 2.75rem' }}>
              <div
                className="about-profile-layout"
                style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', alignItems: 'flex-start' }}
              >
                <img
                  src="/assets/Matt.jpg"
                  alt="Matt Ghiasi"
                  style={{
                    width: '200px',
                    height: '200px',
                    borderRadius: '1rem',
                    objectFit: 'cover',
                    objectPosition: 'center 30%',
                    border: '3px solid rgba(29, 122, 51, 0.3)',
                    flexShrink: '0',
                  }}
                />{' '}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                    <h2 data-size="h3" style={{ fontSize: '1.5rem' }}>Matt Ghiasi</h2>
                  </div>
                  <p className="text-emerald" style={{ fontWeight: '700', marginBottom: '1rem' }}>
                    {'Co-Founder & Managing Partner, Revenue & Growth'}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '15px' }}>
                    <p>
                      {
                        'Matt Ghiasi is Co-Founder and Managing Partner of Smart Expedite Inc., where he leads Revenue & Growth. With more than 30 years of experience spanning business leadership, entrepreneurship, business development, and operations management, Matt brings a proven track record of building businesses, developing strategic client relationships, negotiating contracts, and driving revenue growth. As President and Director of staffing and consulting businesses for 22 years, he led business operations, financial management, client development, and talent acquisition across transportation, manufacturing, real estate development, and engineering sectors.'
                      }
                    </p>
                    <p>
                      Matt also brings extensive hands-on transportation and logistics experience, having managed
                      drivers, vehicle fleets, daily route operations, safety, regulatory compliance, and customer
                      relationships under a long-term transportation services contract with a Fortune 500 company. At
                      Smart Expedite, he applies this combination of operational expertise and commercial leadership to
                      expanding the company's market presence, developing shipper and carrier relationships, and
                      advancing a technology-driven approach to expedited freight. His focus is on building lasting
                      partnerships and sustainable growth while helping make expedited logistics more transparent,
                      efficient, and reliable for shippers and carriers alike.
                    </p>
                  </div>
                  <div className="btn-group" style={{ marginTop: '1.75rem' }}>
                    <Link to="/about#contact-support" className="btn btn-outline-emerald">
                      Contact Us
                    </Link>{' '}
                    <Link to="/shippers" className="btn btn-secondary">
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="text-center">
            <div className="scroll-animate">
              <p className="section-label" style={{ color: 'var(--muted-foreground)' }}>
                Our Mission
              </p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>
                Modernize expedited freight with
                <br />
                transparency, reliability, and respect
              </h2>
            </div>
            <div className="scroll-animate" data-delay="200">
              <p style={{ maxWidth: '75ch', margin: '0 auto' }}>
                We believe freight should be handled with discipline, clarity, and respect for reality. Too many systems
                create confusion through layers of markup and misalignment.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '3rem' }}>
            <div className="scroll-animate">
              <p className="section-label" style={{ color: 'var(--muted-foreground)' }}>
                Core Values
              </p>
            </div>
            <div className="scroll-animate" data-delay="100">
              <h2>What We Stand For</h2>
            </div>
          </div>
          <div className="grid md-grid-3 gap-5">
            <div className="scroll-animate">
              <div className="card text-center" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '64px', height: '64px', margin: '0 auto 1.25rem' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /> <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Radical Transparency</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Both shippers and carriers see exactly what the other side pays and earns. No hidden spreads, no
                  mystery markups.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="150">
              <div className="card text-center" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '64px', height: '64px', margin: '0 auto 1.25rem' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /> <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Execution Discipline</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Time-critical freight demands accountability. We track, communicate, and support every shipment from
                  booking to delivery.
                </p>
              </div>
            </div>
            <div className="scroll-animate" data-delay="300">
              <div className="card text-center" style={{ height: '100%', padding: '1.75rem' }}>
                <div className="card-icon" style={{ width: '64px', height: '64px', margin: '0 auto 1.25rem' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>Carrier Respect</h3>
                <p className="text-muted" style={{ fontSize: '14px' }}>
                  Carriers are essential partners, not expendable commodities. Fair rates, fast payment options, and
                  support that actually answers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="scroll-animate scale">
            <div className="cta-section">
              <p className="section-label" style={{ color: 'var(--muted-foreground)' }}>
                Ready to Work Together?
              </p>
              <h2>Experience Freight Done Right</h2>
              <p style={{ maxWidth: '60ch', margin: '0 auto 1.75rem' }}>
                Whether you're shipping time-critical cargo or hauling expedited loads, we're here to make it better.
              </p>
              <div className="btn-group justify-center">
                <Link to="/about#contact-support" className="btn btn-primary">
                  Contact Us
                </Link>{' '}
                <Link to="/#quote" className="btn btn-secondary">
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactSupport />
    </Layout>
  );
}
