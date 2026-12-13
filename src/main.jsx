import './theme/clearLegacyPreference.js';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './styles/ui.css';
import './styles/styles.css';
import './home/home.css';
import './styles/site.css';
import './styles/depth.css';
import './styles/filled-buttons.css';

if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
const root = document.getElementById('root');
// The homepage ships prerendered HTML; hydrate it only on the route it was made for.
const here = window.location.pathname.replace(/\/+$/, '') || '/';
if (root.dataset.prerendered && root.dataset.prerendered === here) hydrateRoot(root, tree);
else createRoot(root).render(tree);
