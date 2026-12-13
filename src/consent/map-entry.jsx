import '../theme/clearLegacyPreference.js';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import QuoteCard from '../home/QuoteCard.jsx';
import '../styles/ui.css';
import '../styles/styles.css';
import '../home/home.css';
import '../styles/filled-buttons.css';

function EmbeddedDemo() {
  useEffect(() => {
    const root = document.getElementById('demo');
    const observer = new ResizeObserver(() => {
      window.parent.postMessage({ type: 'truck-map-resize', height: root.offsetHeight }, '*');
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);
  return <div className="sx-quote-anchor"><QuoteCard /></div>;
}

if (self !== top) createRoot(document.getElementById('demo')).render(<EmbeddedDemo />);
