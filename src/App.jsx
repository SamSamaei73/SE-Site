import { Component, Suspense, use, useLayoutEffect } from 'react';
import { Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import CookieConsent from './consent/CookieConsent.jsx';
import HomeHelper from './home/HomeHelper.jsx';
import ExternalRedirect from './components/ExternalRedirect.jsx';
import SeasonLayer from './seasonal/SeasonLayer.jsx';
import { pagePath, usePageTransition } from './hooks/usePageTransition.js';

// The preload and the route share one import, including its Vite CSS dependency.
function page(importPage) {
  let pending, Loaded;
  const load = () => pending ??= importPage().then(module => (Loaded = module.default));
  function Page() {
    const Content = Loaded || use(load());
    return <Content />;
  }
  return { load, Page };
}

const pages = {
  '/': page(() => import('./pages/Home.jsx')),
  // Cloudflare Pages 308s /truck-rate-map.html to this clean URL.
  '/truck-rate-map': page(() => import('./pages/TruckRateMap.jsx')),
  '/shippers': page(() => import('./pages/Shippers.jsx')),
  '/carriers': page(() => import('./pages/Carriers.jsx')),
  '/services': page(() => import('./pages/Services.jsx')),
  '/about': page(() => import('./pages/About.jsx')),
  '/book-a-demo': page(() => import('./pages/BookDemo.jsx')),
  '/terms': page(() => import('./pages/Terms.jsx')),
  '/privacy': page(() => import('./pages/Privacy.jsx')),
  '/messaging': page(() => import('./pages/Messaging.jsx')),
  '/biometric': page(() => import('./pages/Biometric.jsx')),
};

class PageErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { document.title = 'Page unavailable | Smart Expedite'; }
  render() {
    if (this.state.failed) return <main id="main" tabIndex={-1} className="section container">
      <h1>This page couldn’t load</h1>
      <a className="sx-text-link" href={this.props.href}>Reload this page</a>
    </main>;
    return this.props.children;
  }
}

// Runs only after the actual route (or its error message) is in the DOM.
function Ready({ location, onReady }) {
  useLayoutEffect(() => {
    onReady(location);
    // Publishes which page React has mounted or hydrated, for code that decorates
    // the page from outside React (the seasonal layer). Prerendered HTML is in the
    // DOM before this, and changing it then breaks hydration.
    document.documentElement.dataset.sxPage = pagePath(location);
  }, [location, onReady]);
  return null;
}

function Redirects() {
  const { search, hash } = useLocation();
  return <Routes>
    {Object.keys(pages).filter(path => !path.endsWith('.html')).map(path =>
      <Route key={path} path={(path === '/' ? '/index' : path) + '.html'} element={<Navigate to={{ pathname: path, search, hash }} replace />} />
    )}
    <Route path="/contact" element={<Navigate replace to="/about#contact-support" />} />
    <Route path="/contact.html" element={<Navigate replace to="/about#contact-support" />} />
    <Route path="/account" element={<ExternalRedirect to="https://www.smartexpedite.app/" />} />
    <Route path="/account.html" element={<ExternalRedirect to="https://www.smartexpedite.app/" />} />
    <Route path="/brochure" element={<ExternalRedirect to="/assets/smart-expedite-brochure.pdf" />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}

function SiteShell({ shown, onReady }) {
  const home = pagePath(shown) === '/';
  return <>
    <div className="sx">
      <a className="sx-skip" href="#main">Skip to content</a>
      <SiteHeader />
      <div className={home ? 'sx sx-home' : 'sx sx-site'}>
        {home && <div className="sx-home-map" aria-hidden="true" />}
        <Suspense fallback={null}>
          <PageErrorBoundary key={pagePath(shown)} href={shown.pathname + shown.search + shown.hash}>
            <Outlet />
          </PageErrorBoundary>
          <Ready location={shown} onReady={onReady} />
        </Suspense>
        <SiteFooter />
      </div>
    </div>
    <div className="sx"><HomeHelper /><CookieConsent /></div>
    <SeasonLayer />
  </>;
}

export default function App() {
  const requested = useLocation();
  const destination = pages[pagePath(requested)];
  const { shown, onReady } = usePageTransition(destination);
  return <>
    {pagePath(requested) === '/shippers' && ['#rate-calculator', '#truck-rate-map'].includes(requested.hash) &&
      <Navigate replace to="/#quote" />}
    {!destination && <Redirects />}
    <Routes location={shown}>
      <Route element={<SiteShell shown={shown} onReady={onReady} />}>
        {Object.entries(pages).map(([path, { Page }]) =>
          <Route key={path} path={path} element={<Page />} />
        )}
        <Route path="*" element={<></>} />
      </Route>
    </Routes>
  </>;
}
