import { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout.jsx';

// Keep the standalone demo and third-party embeds on the shared Marketplace form.
export default function TruckRateMap() {
  const frame = useRef(null);
  const [height, setHeight] = useState(770);
  useEffect(() => {
    document.title = 'Check Route & Availability | Smart Expedite';
    function resize(event) {
      if (event.origin === location.origin && event.source === frame.current?.contentWindow &&
          event.data?.type === 'truck-map-resize' && Number.isFinite(event.data.height) && event.data.height > 0) {
        setHeight(Math.ceil(event.data.height));
      }
    }
    window.addEventListener('message', resize);
    return () => window.removeEventListener('message', resize);
  }, []);
  return <Layout>
    <section className="sx-rate-map-tool" aria-label="Route and availability demo">
      <iframe ref={frame} title="Route and availability demo" src="/embed/truck-rate-map.html" height={height} />
    </section>
  </Layout>;
}
