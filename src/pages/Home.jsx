import { useRef } from 'react';
import { Link } from 'react-router-dom';
import SiteFooter from '../components/SiteFooter.jsx';
import { usePageBehaviors } from '../hooks/usePageBehaviors.js';
import SiteHeader from '../components/SiteHeader.jsx';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import './HomeHero.css';
import QuoteCard from '../home/QuoteCard.jsx';
import SceneLayers from '../home/SceneLayers.jsx';
import AppShowcase from '../home/AppShowcase.jsx';
import { JourneySections, AfterSections } from '../home/HomeSections.jsx';
import ScenePlate from '../home/ScenePlate.jsx';
import '../home/journey.css';

// The original logo on the parked vans: rear doors of the two vans at the opened bays,
// side panel and rear doors of the van by the lawn (percent of the dock photo).
const DOCK_DECALS = [
  { x: 47.5, y: 41.1, w: 3.6 },
  { x: 58.3, y: 40.5, w: 3.6 },
  { x: 79.8, y: 46.4, w: 5, t: 'rotate(12deg) skewX(-10deg)' },
  { x: 85.8, y: 48.6, w: 3.3 },
];
import { CARRIER_REGISTER_URL, WEB_APP_URL } from '../home/links.js';

const TITLE = 'Expedited Freight Marketplace | Smart Expedite';
const DESCRIPTION = 'Request offers from verified cargo van and straight truck carriers for time-critical freight. Smart Expedite Marketplace: direct, transparent, secure.';

export default function Home() {
  usePageBehaviors();
  const journeyRef = useRef(null);

  useRouteMeta('/');

  return (
    <div className="sx sx-home">
      <a className="sx-skip" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <div className="sx-journey" ref={journeyRef}>
          <SceneLayers rootRef={journeyRef} />

          <section className="sx-hero" aria-labelledby="hero-title">
            <div className="sx-wrap sx-hero-copy" data-solid>
              <h1 id="hero-title" className="sx-h1">Your Direct Connection to Trusted Carriers</h1>
              <p className="sx-tagline"><span className="sx-slogan"><span>Direct</span><span>Transparent</span><span>Secure</span></span></p>
              <p className="sx-hero-sub">Request offers from cargo van and straight truck carriers for your time-critical freight.</p>
              <div className="sx-row sx-row-center sx-hero-actions">
                <a className="sx-btn sx-btn-primary" href={WEB_APP_URL}>Open Web App</a>
                <a className="sx-btn sx-btn-outline" href="#quote">Get a Quote</a>
              </div>
            </div>
            <div className="sx-dock" aria-hidden="true">
              {/* The van parks at the open bay; the route starts there. */}
              <ScenePlate
                name="dock"
                priority
                sizes="(max-width: 620px) 620px, 100vw"
                points={[{ x: 25.7, y: 56.8, route: 'start' }]}
                decals={DOCK_DECALS}
              />
            </div>
          </section>

          <section id="quote" className="sx-quote-section" aria-label="Request carrier offers">
            <div className="sx-wrap">
              <div className="sx-quote-anchor" data-route-stage data-pin="Create shipment" data-solid>
                <QuoteCard />
                <p className="sx-ai-note"><strong>Create with AI</strong> In the app, describe your load by text or voice, then review the shipment draft before requesting offers.</p>
              </div>
            </div>
          </section>

          <JourneySections />

          <figure className="sx-handover">
            <div className="sx-handover-frame">
              <img src="/assets/home/scene/handover-1280.webp"
                srcSet="/assets/home/scene/handover-640.webp 640w, /assets/home/scene/handover-1280.webp 1280w"
                sizes="(max-width: 759px) 84vw, min(66vw, 880px)"
                width="1280" height="853" loading="lazy" decoding="async"
                alt="A courier hands a carton to the recipient at her front door. A white cargo van is parked at the curb." />
              <span data-route="end" aria-hidden="true" />
            </div>
            <figcaption>Illustrative shipment journey<span className="sx-sr">: create shipment, request carrier offers, select carrier, pickup, in transit, delivery.</span></figcaption>
          </figure>
        </div>

        <AfterSections />

        <section className="sx-carriers" aria-labelledby="carriers-title">
          <div className="sx-wrap sx-carriers-inner">
            <div>
              <h2 id="carriers-title" className="sx-h3">Hauling with a cargo van or straight truck?</h2>
              <p>Carriers have their own path: apply, add your vehicles and drivers, then send offers on loads that fit your equipment.</p>
            </div>
            <div className="sx-row">
              <Link className="sx-btn sx-btn-primary" to="/carriers">See how carriers work</Link>
              <a className="sx-btn sx-btn-ghost" href={CARRIER_REGISTER_URL}>Apply in the web app</a>
            </div>
          </div>
        </section>

        <AppShowcase />

        <section className="sx-close sx-map-wash" aria-labelledby="close-title">
          <div className="sx-wrap sx-center">
            <p className="sx-eyebrow">Access the platform</p>
            <h2 id="close-title" className="sx-h2">Ready to move time-critical freight?</h2>
            <p className="sx-sec-lede sx-center-lede">Request offers, compare carriers and follow every load in the web app.</p>
            <div className="sx-row sx-row-center">
              <a className="sx-btn sx-btn-primary" href={WEB_APP_URL}>Open Web App</a>
              <a className="sx-btn sx-btn-outline" href="#quote">Get a Quote</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
