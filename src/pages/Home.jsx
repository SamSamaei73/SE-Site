import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { usePageBehaviors } from '../hooks/usePageBehaviors.js';
import { useRouteMeta } from '../seo/useRouteMeta.js';
import './HomeHero.css';
import QuoteCard from '../home/QuoteCard.jsx';
import SceneLayers from '../home/SceneLayers.jsx';
import { CHECKPOINTS } from '../home/checkpoints.js';
import { useHomeReveals } from '../home/useHomeReveals.js';
import AppShowcase from '../home/AppShowcase.jsx';
import { JourneySections, AfterSections } from '../home/HomeSections.jsx';
import ScenePlate from '../home/ScenePlate.jsx';
import '../home/journey.css';

import { WEB_APP_URL } from '../home/links.js';

// The departing van has its side-door logo in the cutout.
const STATIONARY_DECALS = [
  { x: 79.8, y: 46.4, w: 5, t: 'rotate(12deg) skewX(-10deg)' },
  { x: 85.8, y: 48.6, w: 3.3 },
];

const TITLE = 'Expedited Freight Marketplace | Smart Expedite';
const DESCRIPTION = 'Request offers from verified cargo van and straight truck carriers for time-critical freight. Smart Expedite Marketplace: direct, transparent, secure.';

export default function Home() {
  usePageBehaviors();
  const journeyRef = useRef(null);
  const mainRef = useRef(null);
  useHomeReveals(mainRef);

  useRouteMeta('/');

  return (
      <main id="main" tabIndex={-1} ref={mainRef}>
        <div className="sx-journey" ref={journeyRef}>
          <SceneLayers rootRef={journeyRef} />

          <section className="sx-hero" aria-labelledby="hero-title">
            <div className="sx-wrap sx-hero-copy" data-solid>
              <h1 id="hero-title" className="sx-h1">Your Direct Connection to Trusted Carriers</h1>
              <p className="sx-tagline"><span className="sx-slogan"><span>Direct</span><span>Transparent</span><span>Secure</span></span></p>
              <p className="sx-hero-sub">Request offers from cargo van and straight truck carriers for your time-critical freight.</p>
              <div className="sx-row sx-row-center sx-hero-actions">
                <a className="sx-btn sx-btn-primary" href={WEB_APP_URL}>Open Web App</a>
                <Link className="sx-btn sx-btn-outline" to="/book-a-demo">Book a Demo</Link>
              </div>
            </div>
            <div className="sx-dock" aria-hidden="true">
              <ScenePlate name="dock" photo="dock-departure" priority decals={STATIONARY_DECALS}
                sizes="(max-width: 620px) 620px, (min-width: 1800px) 1800px, 100vw">
                <span className="sx-yard-origin" data-route="parked" />
                <span className="sx-yard-join" data-route="apron" />
              </ScenePlate>
            </div>
            <div className="sx-departure-foreground" aria-hidden="true">
              <div className="sx-yard-van-layer">
                <div className="sx-yard-parked">
                  <img className="sx-parked-cutout" src="/assets/home/scene/van-departure-front.webp" fetchPriority="high" alt="" />
                </div>
                <img className="sx-yard-frame" src="/assets/home/scene/dock-departure-frame.webp" width="36" height="150" alt="" />
              </div>
            </div>
          </section>

          <section id="quote" className="sx-quote-section" aria-label="Check Route & Availability">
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
              <img src="/assets/home/scene/warehouse-delivery.jpg?v=2"
                width="722" height="493" loading="lazy" decoding="async"
                alt="A worker in a yellow safety vest stands beside palletized cartons at the open rear of a Smart Expedite truck at a warehouse dock." />
              <span data-route="end" aria-hidden="true" />
            </div>
            <figcaption className="sx-sr">
              <span>Illustrative shipment journey</span>
              <ol>{Object.entries(CHECKPOINTS).map(([title, stage]) =>
                <li key={title}>{title}. {stage.bullets.join('. ')}.</li>
              )}</ol>
            </figcaption>
          </figure>
        </div>

        <AfterSections />

        <AppShowcase />

        <section className="sx-close" aria-labelledby="close-title">
          <div className="sx-wrap sx-center">
            <h2 id="close-title" className="sx-h2">Ready to move time-critical freight?</h2>
            <div className="sx-row sx-row-center">
              <a className="sx-btn sx-btn-primary" href={WEB_APP_URL}>Open Web App</a>
              <a className="sx-btn sx-btn-outline" href="#quote">Check Route & Availability</a>
            </div>
          </div>
        </section>
      </main>
  );
}
