import { useEffect, useRef, useState } from 'react';
import 'leaflet/dist/leaflet.css';
import { formatRouteMiles } from './quoteRouting.js';
import { NETWORK, milesBetween } from './networkFleet.js';
import { SUPPORT_URL } from './links.js';
import './quote-route.css';

// Empty map: centred on Chicago (41.88, -87.63), wide enough to reach the East Coast and Texas.
const CHICAGO_VIEW = [[33.2, -97.6], [48.6, -77.6]];
const NATIONWIDE_VIEW = [[24.6, -124.6], [49.2, -67.2]];
const CLUSTER_PX = 46;
const SELECTED_MILES = 120;

function vehicleIcon(L, vehicle, selected, index) {
  return L.divIcon({
    className: 'sx-net-marker' + (selected ? ' is-selected' : ''),
    iconSize: [38, 38], iconAnchor: [19, 19],
    html: '<span class="sx-net-disc" style="--d:' + (index * 28) + 'ms"><img src="/assets/home/equipment/quote/' + vehicle.image
      + '.webp" alt="" draggable="false"></span><span class="sx-net-tip">' + vehicle.name + ' · ' + vehicle.hub + '<small>Illustrative coverage</small></span>',
  });
}

function clusterIcon(L, count, selected, index) {
  const size = count > 9 ? 46 : 40;
  return L.divIcon({
    className: 'sx-net-cluster' + (selected ? ' is-selected' : ''),
    iconSize: [size, size], iconAnchor: [size / 2, size / 2],
    html: '<span style="--d:' + (index * 28) + 'ms"><b>' + count + '</b></span>',
  });
}

// A light grid clustering pass: no extra library for ~100 static markers.
function cluster(map, items) {
  const groups = [];
  for (const item of items) {
    const point = map.latLngToLayerPoint(item.coords);
    const group = groups.find(g => g.point.distanceTo(point) < CLUSTER_PX);
    if (group) group.items.push(item);
    else groups.push({ point, items: [item] });
  }
  return groups;
}

function RouteMap({ pickup, delivery, route }) {
  const container = useRef(null);
  const lastFrame = useRef(null);
  const [engine, setEngine] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [nationwide, setNationwide] = useState(false);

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
          zoomAnimation: false, scrollWheelZoom: false,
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

  // Illustrative network markers, clustered for the current zoom.
  const focus = pickup?.coords;
  useEffect(() => {
    if (!engine) return;
    const { L, map } = engine;
    const layer = L.layerGroup().addTo(map);
    const near = item => milesBetween(item.coords, focus || [41.88, -87.63]) <= SELECTED_MILES;
    let first = true;
    function draw() {
      layer.clearLayers();
      cluster(map, NETWORK).forEach((group, index) => {
        const order = first ? index : 0;
        const selected = group.items.some(near);
        if (group.items.length === 1) {
          L.marker(group.items[0].coords, { icon: vehicleIcon(L, group.items[0], selected, order), keyboard: false, riseOnHover: true }).addTo(layer);
          return;
        }
        const bounds = L.latLngBounds(group.items.map(item => item.coords));
        L.marker(bounds.getCenter(), { icon: clusterIcon(L, group.items.length, selected, order), keyboard: false,
          title: group.items.length + ' illustrative coverage markers: select to zoom in' })
          .on('click', () => map.flyToBounds(bounds.pad(.6), { maxZoom: 9, duration: .5 }))
          .addTo(layer);
      });
      first = false;
    }
    // The view is set by the framing effect below; draw once it exists.
    map.whenReady(draw);
    map.on('zoomend', draw);
    return () => { map.off('load', draw); map.off('zoomend', draw); layer.remove(); };
  }, [engine, focus]);

  useEffect(() => {
    if (!engine) return;
    const { L, map } = engine;
    const layers = L.layerGroup().addTo(map);
    if (route) {
      L.polyline(route.points, { color: '#04140c', weight: 9, opacity: 0.55, interactive: false, className: 'sx-route-casing' }).addTo(layers);
      const line = L.polyline(route.points, { color: '#1EEBA7', weight: 4, interactive: false, className: 'sx-route-line' }).addTo(layers);
      // Draw the road route from pickup to delivery once.
      const path = line.getElement();
      if (path && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length + ' ' + length;
        path.style.strokeDashoffset = String(length);
        path.getBoundingClientRect();
        path.style.transition = 'stroke-dashoffset 1.25s cubic-bezier(.45,0,.2,1)';
        path.style.strokeDashoffset = '0';
        path.addEventListener('transitionend', () => { path.style.strokeDasharray = ''; path.style.transition = ''; }, { once: true });
      }
    }
    const bounds = L.latLngBounds(route?.points || []);
    for (const [type, place] of [['Pickup', pickup], ['Delivery', delivery]]) {
      if (!place) continue;
      bounds.extend(place.coords);
      const pickupNorth = !pickup || !delivery || pickup.coords[0] >= delivery.coords[0];
      const below = type === 'Delivery' ? pickupNorth : !pickupNorth;
      const icon = L.divIcon({
        className: 'sx-route-pin sx-route-pin-' + type.toLowerCase() + (below ? ' is-below' : ''),
        iconSize: [16, 16], iconAnchor: [8, 8],
        html: '<span>' + type + '</span>',
      });
      L.marker(place.coords, { icon, interactive: false, keyboard: false, title: type + ' · ' + place.label, zIndexOffset: 1000 }).addTo(layers);
    }

    const target = bounds.isValid() ? bounds : L.latLngBounds(nationwide ? NATIONWIDE_VIEW : CHICAGO_VIEW);
    const options = bounds.isValid()
      ? { maxZoom: 10, paddingTopLeft: [48, 104], paddingBottomRight: [48, 56] }
      : { padding: [8, 8] };

    function frame() {
      map.invalidateSize({ pan: false });
      const size = map.getSize();
      const previous = lastFrame.current;
      const resized = !previous || !size.equals(previous.size);
      if (!resized && previous.pickup === pickup && previous.delivery === delivery && previous.nationwide === nationwide
          && previous.bounds.pad(0.03).contains(target)) return;

      lastFrame.current = { size, bounds: target, pickup, delivery, nationwide };
      if (resized || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        map.stop().fitBounds(target, { ...options, animate: false });
      } else {
        map.flyToBounds(target, { ...options, duration: 0.6 });
      }
    }
    frame();
    const resize = new ResizeObserver(frame);
    resize.observe(container.current);
    return () => { resize.disconnect(); layers.remove(); };
  }, [engine, pickup, delivery, route, nationwide]);

  const empty = !pickup && !delivery;
  return <>
    {/* Leaflet owns this element's classes: state classes live on the parent. */}
    <div ref={container} className="sx-route-map" role="region" aria-label="Route map with illustrative network coverage" />
    {empty && engine && <div className="sx-map-views" role="group" aria-label="Map view">
      <button type="button" aria-pressed={!nationwide} onClick={() => setNationwide(false)}>Chicago</button>
      <button type="button" aria-pressed={nationwide} onClick={() => setNationwide(true)}>Nationwide</button>
    </div>}
    {failed && <button type="button" className="sx-route-map-retry" onClick={() => { setFailed(false); setAttempt(n => n + 1); }}>Reload map</button>}
  </>;
}

const STEPS = ['Locating pickup and delivery', 'Calculating road route', 'Route ready'];

export default function QuoteRoutePreview({ routing, phase }) {
  const { pickup, delivery, route } = routing;
  let message = 'Choose pickup and delivery';
  let retry;
  const error = pickup.error || delivery.error;
  if (error) {
    message = pickup.error ? 'Pickup: ' + pickup.error : 'Delivery: ' + delivery.error;
    retry = pickup.error ? pickup.retry : delivery.retry;
  } else if (pickup.loading || delivery.loading) {
    message = pickup.loading ? 'Finding pickup…' : 'Finding delivery…';
  } else if (route.error) {
    message = route.error;
    retry = route.retry;
  } else if (pickup.point && delivery.point) {
    message = route.loading ? 'Calculating road route…' : 'Press Calculate for road miles';
  } else if (pickup.value || delivery.value) {
    message = pickup.value ? 'Choose a delivery location' : 'Choose a pickup location';
  }
  const step = !(pickup.point && delivery.point) ? 0 : route.value ? 2 : 1;

  const state = route.value ? ' has-route' : pickup.pin || delivery.pin ? ' has-stops' : '';
  return <div className={'sx-route-geography' + state}>
    <RouteMap pickup={pickup.pin} delivery={delivery.pin} route={route.value} />
    <div className="sx-route-info" role="status" aria-live="polite" aria-atomic="true">
      <span>Driving distance</span>
      {route.value ? <strong key={route.value.miles}>{formatRouteMiles(route.value.miles)}</strong> :
        <div>{message}{(error || route.error) && <div className="sx-routing-actions">
          {retry && <button type="button" onClick={retry}>Retry</button>}
          <a href={SUPPORT_URL}>Contact Support</a>
        </div>}</div>}
    </div>
    {phase === 'calculating' && !route.error && !error && <div className="sx-calc-progress" aria-hidden="true">
      <span className="sx-calc-scan" />
      <ol>{STEPS.map((label, i) => <li key={label} className={i < step ? 'is-done' : i === step ? 'is-active' : ''}>{label}</li>)}</ol>
    </div>}
    <p className="sx-net-legend"><span aria-hidden="true" />Illustrative network coverage · not live vehicle locations</p>
  </div>;
}
