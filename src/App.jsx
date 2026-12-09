import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
const Home = lazy(() => import('./pages/Home.jsx'));
const Shippers = lazy(() => import('./pages/Shippers.jsx'));
const Carriers = lazy(() => import('./pages/Carriers.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
import CookieConsent from './consent/CookieConsent.jsx';
import HomeHelper from './home/HomeHelper.jsx';
const Terms = lazy(() => import('./pages/Terms.jsx'));
const Privacy = lazy(() => import('./pages/Privacy.jsx'));
const Messaging = lazy(() => import('./pages/Messaging.jsx'));
const Biometric = lazy(() => import('./pages/Biometric.jsx'));
import ExternalRedirect from './components/ExternalRedirect.jsx';
import { ThemeContext, useSiteTheme } from './theme/useSiteTheme.js';

const pages = [
  ['/', Home, 'index'],
  ['/shippers', Shippers],
  ['/carriers', Carriers],
  ['/services', Services],
  ['/about', About],
  ['/terms', Terms],
  ['/privacy', Privacy],
  ['/messaging', Messaging],
  ['/biometric', Biometric],
];

export default function App() {
  const theme = useSiteTheme();
  return (
    <ThemeContext.Provider value={theme}>
    <Suspense fallback={null}>
      <Routes>
        {pages.map(([path, Page, legacy]) => [
          <Route key={path} path={path} element={<Page />} />,
          // Keep old links like /shippers.html working
          <Route
            key={path + '.html'}
            path={`/${legacy || path.slice(1)}.html`}
            element={<Navigate to={path} replace />}
          />,
        ])}
        <Route path="/contact" element={<Navigate replace to="/about#contact-support" />} />
        <Route path="/contact.html" element={<Navigate replace to="/about#contact-support" />} />
        <Route path="/account" element={<ExternalRedirect to="https://www.smartexpedite.app/" />} />
        <Route path="/account.html" element={<ExternalRedirect to="https://www.smartexpedite.app/" />} />
        <Route path="/brochure" element={<ExternalRedirect to="/assets/smart-expedite-brochure.pdf" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
    <div className="sx"><HomeHelper /><CookieConsent /></div>
    </ThemeContext.Provider>
  );
}
