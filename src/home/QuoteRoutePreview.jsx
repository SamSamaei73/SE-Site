import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { formatRouteMiles } from './quoteRouting.js';
import { PICKUP_RADIUS_MILES, simulatedUnits } from './pickupAvailability.js';
import { SUPPORT_URL } from './links.js';
import './quote-route.css';

// Empty map: centred on Chicago (41.88, -87.63), wide enough to show the Midwest.
const DEFAULT_VIEW = [[37.4, -95.6], [46.4, -79.6]];

function RouteMap({ pickup, delivery, route }) {
  const container = useRef(null);
  const lastFrame = useRef(null);
  const [engine, setEngine] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    let map;
    const element = container.current;
    async function initialize() {
      try {
        const { default: L } = await import('leaflet');
        if (!active) return;
        map = L.map(element, {
          zoomControl: false, attributionControl: true, zoomSnap: 0,
          zoomAnimation: false,
        });
        L.control.zoom({ position: 'topright' }).addTo(map);
        map.attributionControl.setPrefix(false);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        }).addTo(map);
        setEngine({ L, map });
      } catch { if (active) setFailed(true); }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { observer.disconnect(); initialize(); }
    }, { rootMargin: '400px' });
    observer.observe(element);
    return () => { active = false; observer.disconnect(); map?.remove(); };
  }, [attempt]);

  useEffect(() => {
    if (!engine) return;
    const { L, map } = engine;
    const layers = L.layerGroup().addTo(map);
    if (route) {
      L.polyline(route.points, { color: '#fff', weight: 7, opacity: 0.92, interactive: false }).addTo(layers);
      L.polyline(route.points, { color: '#197538', weight: 4, interactive: false, className: 'sx-route-line' }).addTo(layers);
    }
    const bounds = L.latLngBounds(route?.points || []);
    for (const [type, place] of [['Pickup', pickup], ['Delivery', delivery]]) {
      if (!place) continue;
      bounds.extend(place.coords);
      const pickupNorth = !pickup || !delivery || pickup.coords[0] >= delivery.coords[0];
      const below = type === 'Delivery' ? pickupNorth : !pickupNorth;
      const icon = L.divIcon({
        className: 'sx-route-pin sx-route-pin-' + type.toLowerCase() + (below ? ' is-below' : ''),
        iconSize: [14, 14], iconAnchor: [7, 7],
        html: '<span>' + type + '</span>',
      });
      L.marker(place.coords, { icon, interactive: false, keyboard: false, title: type + ' · ' + place.label }).addTo(layers);
    }

    const target = bounds.isValid() ? bounds : L.latLngBounds(DEFAULT_VIEW);
    const options = bounds.isValid()
      ? { maxZoom: 10, paddingTopLeft: [41, 82], paddingBottomRight: [41, 45] }
      : { padding: [12, 8] };

    function frame() {
      map.invalidateSize({ pan: false });
      const size = map.getSize();
      const previous = lastFrame.current;
      const resized = !previous || !size.equals(previous.size);
      // The two markers usually already frame the returned road geometry.
      if (!resized && previous.pickup === pickup && previous.delivery === delivery
          && previous.bounds.pad(0.03).contains(target)) return;

      lastFrame.current = { size, bounds: target, pickup, delivery };
      if (resized || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        map.stop().fitBounds(target, { ...options, animate: false });
      } else {
        map.flyToBounds(target, { ...options, duration: 0.32 });
      }
    }
    frame();
    const resize = new ResizeObserver(frame);
    resize.observe(container.current);
    return () => { resize.disconnect(); layers.remove(); };
  }, [engine, pickup, delivery, route]);

  return <>
    <div ref={container} className="sx-route-map" role="region" aria-label="Planned driving route map" />
    {failed && <button type="button" className="sx-route-map-retry" onClick={() => { setFailed(false); setAttempt(n => n + 1); }}>Reload map</button>}
  </>;
}

function Stop({ type, place }) {
  const name = place?.label || type + ' location';
  return <div className={'sx-route-stop sx-route-stop-' + type.toLowerCase()}>
    <span className="sx-route-caption">{type}</span>
    <span key={name} className={'sx-route-name' + (place ? ' is-confirmed' : '')} title={name}>{name}</span>
  </div>;
}

export default function QuoteRoutePreview({ routing, equipment, options }) {
  const { pickup, delivery, route } = routing;
  const selected = options.find(option => option.value === equipment);
  const showUnits = pickup.value && selected && selected.value !== 'help';
  let message = 'Enter pickup and delivery';
  let retry;
  if (pickup.error || delivery.error) {
    message = pickup.error ? 'Pickup ZIP: ' + pickup.error : 'Delivery ZIP: ' + delivery.error;
    retry = pickup.error ? pickup.retry : delivery.retry;
  } else if (pickup.loading || delivery.loading) {
    message = pickup.loading ? 'Finding pickup…' : 'Finding delivery…';
  } else if (route.error) {
    message = route.error;
    retry = route.retry;
  } else if (route.loading) {
    message = 'Calculating road route…';
  } else if (pickup.value || delivery.value) {
    message = pickup.value ? 'Enter delivery location' : 'Enter pickup location';
  }

  return <section className="sx-route-preview" aria-label="Route preview">
    <div className="sx-route-summary" aria-live="polite" aria-atomic="true">
      <Stop type="Pickup" place={pickup.value} />
      <div className="sx-route-equipment">
        {options.filter(option => option.image).map(option => (
          <img key={option.value} className={option.value === equipment ? 'is-selected' : ''}
            src={'/assets/home/equipment/quote/' + option.image + '.webp'} loading="lazy"
            alt={option.value === equipment ? option.label : ''} aria-hidden={option.value !== equipment} />
        ))}
        {!selected?.image && <span className="sx-route-connector" aria-hidden="true">→</span>}
      </div>
      <Stop type="Delivery" place={delivery.value} />
    </div>
    <div className="sx-route-geography">
      <RouteMap pickup={pickup.pin} delivery={delivery.pin} route={route.value} />
      <div className="sx-route-info" role="status" aria-live="polite" aria-atomic="true">
        <span>Estimated driving distance</span>
        {route.value ? <strong>{formatRouteMiles(route.value.miles)}</strong> :
          <div>{message}{(pickup.error || delivery.error || route.error) && <div className="sx-routing-actions">
            {retry && <button type="button" onClick={retry}>Retry</button>}
            <a href={SUPPORT_URL}>Contact Support</a>
          </div>}</div>}
      </div>
    </div>
    <div className="sx-availability" role="status" aria-live="polite" aria-atomic="true">
      <h3>Simulated availability</h3>
      <p>{showUnits
        ? <><strong>{simulatedUnits(pickup.value.zip, equipment)}</strong> units available within your pickup area.</>
        : 'Enter a valid pickup ZIP and select a vehicle type.'}</p>
      <p>Pickup radius: {PICKUP_RADIUS_MILES} miles</p>
      <small>Demo estimate only. Actual carrier availability may differ.</small>
    </div>
  </section>;
}
