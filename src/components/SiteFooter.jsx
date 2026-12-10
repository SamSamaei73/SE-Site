import { Link } from 'react-router-dom';
import LinkedInLink from './LinkedInLink.jsx';
import { CookieSettingsButton } from '../consent/CookieConsent.jsx';
import { APP_STORE_URL, GOOGLE_PLAY_URL, WEB_APP_URL } from '../home/links.js';

// Shared footer. Every link leads to a real page or anchor; items without a public
// destination (Broker Bond, Carrier Agreement) were removed rather than left as "#".
const COLUMNS = [
  {
    title: 'Services',
    links: [
      ['Same-Day & Next-Day Expedite', '/services#time-critical'],
      ['JIT & Line-Down', '/services#time-critical'],
      ['AOG & Critical Parts', '/services#specialized'],
      ['Emergency & Recovery', '/services#time-critical'],
      ['Sprinter & Cargo Van', '/services#equipment'],
      ["Straight Truck (12–26')", '/services#equipment'],
    ],
  },
  {
    title: 'Platform',
    links: [
      ['For Shippers', '/shippers'],
      ['Get a Quote', '/#quote'],
      ['For Carriers', '/carriers'],
      ['Carrier Application', '/carriers#apply'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About Us', '/about'],
      ['Contact & Support', '/about#contact-support'],
      ['FMCSA-Licensed Broker', '/terms#terms-of-service-1-parties-and-electronic-acceptance'],
      ['Cargo Claims', '/terms#terms-of-service-8-cargo-claims'],
      ['Terms of Service', '/terms'],
      ['Privacy Policy', '/privacy'],
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="sx-footer">
      <div className="sx-wrap">
        <div className="sx-footer-grid">
          <div className="sx-footer-brand">
            <Link to="/" className="sx-footer-logo" aria-label="Smart Expedite home">
              <img src="/assets/home/logo.webp" alt="" width="480" height="316" loading="lazy" />
            </Link>
            <p className="sx-footer-tag sx-slogan"><span>Direct</span><span>Transparent</span><span>Secure</span></p>
            <p>Smart Expedite Marketplace connects shippers, freight forwarders and 3PLs with carriers running cargo vans and straight trucks.</p>
            <address className="sx-footer-contact">
              <a href="mailto:support@smartexpedite.com">support@smartexpedite.com</a>
              <a href="tel:+13313007200">+1 (331) 300-7200</a>
            </address>
            <div className="sx-footer-apps">
              <a href={WEB_APP_URL}>Open Web App</a>
              <div className="sx-footer-badges">
                <a href={APP_STORE_URL}>
                  <img className="sx-footer-apple-badge" src="/assets/store-badges/app-store.svg" width="120" height="40" alt="Download Smart Expedite on the App Store" />
                </a>
                <a href={GOOGLE_PLAY_URL}>
                  <img src="/assets/store-badges/google-play.png" width="646" height="250" alt="Get Smart Expedite on Google Play" />
                </a>
              </div>
            </div>
          </div>
          {COLUMNS.map(c => (
            <nav key={c.title} className="sx-footer-col" aria-label={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
                {c.title === 'Company' && <li><LinkedInLink>LinkedIn</LinkedInLink></li>}
              </ul>
            </nav>
          ))}
        </div>
        <div className="sx-footer-bottom">
          <p>© 2026 Smart Expedite Inc. All rights reserved. Not an asset-based carrier.</p>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><CookieSettingsButton /></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/messaging">Messaging Information</Link></li>
            <li><Link to="/biometric">Biometric Information Policy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
