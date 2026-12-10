import '../styles/filled-buttons.css';
import { createRoot } from 'react-dom/client';
import { useSiteTheme } from '../theme/useSiteTheme.js';
import LinkedInLink from '../components/LinkedInLink.jsx';
import CookieConsent, { CookieSettingsButton } from './CookieConsent.jsx';

function MapCookieSettings() {
  useSiteTheme();
  return <><LinkedInLink>LinkedIn</LinkedInLink><CookieSettingsButton /><CookieConsent /></>;
}

// When embedded, the map supplies only its functional services. The host
// marketing page already owns the banner and its Google Ads integration.
if (window.top === window) {
  createRoot(document.getElementById('map-cookie-settings')).render(<MapCookieSettings />);
}
