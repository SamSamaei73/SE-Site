import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../components/Layout.jsx';

// The original standalone calculator keeps its own map styles and shareable inputs.
export default function TruckRateMap() {
  const frame = useRef(null);
  const { search } = useLocation();
  const [height, setHeight] = useState(770);
  useEffect(() => {
    document.title = 'Truck Rate Map — Demo | Smart Expedite';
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
    <section className="sx-rate-map-tool" aria-label="Truck rate map demo">
      <iframe ref={frame} title="Truck rate map demo" src={'/embed/truck-rate-map.html' + search} height={height} />
    </section>
  </Layout>;
}
