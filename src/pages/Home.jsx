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

// The original logo on the parked vans: rear doors of the two vans at the opened bays,
// side panel and rear doors of the van by the lawn (percent of the dock photo).
const DOCK_DECALS = [
  { x: 47.5, y: 41.1, w: 3.6 },
  { x: 58.3, y: 40.5, w: 3.6 },
  { x: 79.8, y: 46.4, w: 5, t: 'rotate(12deg) skewX(-10deg)' },
  { x: 85.8, y: 48.6, w: 3.3 },
];
import { WEB_APP_URL } from '../home/links.js';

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
                <a className="sx-btn sx-btn-outline" href="#quote">Get a Quote</a>
              </div>
            </div>
            <div className="sx-dock" aria-hidden="true">
              {/* The van parks at the open bay; the route starts there. */}
              <ScenePlate
                name="dock"
                priority
                sizes="(max-width: 620px) 620px, (min-width: 1800px) 1800px, 100vw"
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
              <img src="/assets/home/scene/receiving-photos-1280.webp"
                srcSet="/assets/home/scene/receiving-photos-640.webp 640w, /assets/home/scene/receiving-photos-1280.webp 1280w"
                sizes="(max-width: 759px) 84vw, min(66vw, 880px)"
                width="1280" height="853" loading="lazy" decoding="async"
                alt="A driver in a yellow reflective vest uses a smartphone to photograph palletized cartons in the marked receiving area of a warehouse." />
              <span data-route="end" aria-hidden="true" />
            </div>
            <figcaption>Capture and upload delivery photos
              <span className="sx-sr">Illustrative shipment journey</span>
              <ol className="sx-sr">{Object.entries(CHECKPOINTS).map(([title, stage]) =>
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
              <a className="sx-btn sx-btn-outline" href="#quote">Get a Quote</a>
            </div>
          </div>
        </section>
      </main>
  );
}
