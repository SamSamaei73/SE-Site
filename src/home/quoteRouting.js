import { useCallback, useEffect, useState } from 'react';

// The legacy quote map uses US Nominatim lookups and OSRM's driving profile.
const NOMINATIM = 'https://nominatim.openstreetmap.org';
const OSRM = 'https://router.project-osrm.org/route/v1/driving';
let nextLookup = 0;

async function readJson(url, signal) {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Service unavailable');
  return response.json();
}

// Pace lookups when both locations are committed together.
async function lookup(path, params, signal) {
  const start = Math.max(Date.now(), nextLookup);
  nextLookup = start + 1050;
  await new Promise(resolve => setTimeout(resolve, start - Date.now()));
  signal.throwIfAborted();
  return readJson(NOMINATIM + path + '?' + new URLSearchParams({ ...params, format: 'json', addressdetails: '1' }), signal);
}

function city(address) {
  return address.city || address.town || address.village || address.hamlet;
}

async function geocode(query, signal, placeCache) {
  const key = query.toLowerCase();
  if (placeCache.has(key)) return placeCache.get(key);
  const [hit] = await lookup('/search', { q: query, countrycodes: 'us', limit: '1' }, signal);
  if (!hit || !validPoint([Number(hit.lon), Number(hit.lat)])) throw new Error('Location not found');
  let address = hit.address || {};
  if (!city(address) && /^\d{5}$/.test(query)) {
    const nearby = await lookup('/reverse', { lon: hit.lon, lat: hit.lat, zoom: '18' }, signal);
    address = { ...address, ...nearby.address };
  }
  const region = address['ISO3166-2-lvl4']?.replace(/^US-/, '') || address.state;
  const name = city(address) || address.municipality || hit.name || query;
  const place = { label: [name, region].filter(Boolean).join(', '), coords: [Number(hit.lat), Number(hit.lon)] };
  placeCache.set(key, place);
  return place;
}

function validPoint(point) {
  return Array.isArray(point) && Number.isFinite(point[0]) && Math.abs(point[0]) <= 180
    && Number.isFinite(point[1]) && Math.abs(point[1]) <= 90;
}

async function drive(waypoints, signal) {
  const data = await readJson(OSRM + '/' + waypoints + '?overview=full&geometries=geojson&steps=false', signal);
  const route = data.routes?.[0];
  const line = route?.geometry?.coordinates;
  if (data.code !== 'Ok' || route?.geometry?.type !== 'LineString' || !Array.isArray(line) || line.length < 2
      || !line.every(validPoint) || !Number.isFinite(route.distance) || route.distance < 0) {
    throw new Error('Driving route unavailable');
  }
  return { points: line.map(([lng, lat]) => [lat, lng]), miles: route.distance / 1609.34 };
}

// Results belong to their exact input. An edit hides the old result on that render,
// including when the provider finishes a cancelled request out of order.
function useRequest(key, request) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!key) { setResult(null); return; }
    const controller = new AbortController();
    let current = true;
    const timeout = setTimeout(() => controller.abort(), 12000);
    request(key, controller.signal).then(
      value => { if (current) setResult({ key, attempt, value }); },
      () => { if (current) setResult({ key, attempt, error: true }); },
    ).finally(() => clearTimeout(timeout));
    return () => { current = false; controller.abort(); clearTimeout(timeout); };
  }, [key, request, attempt]);

  const match = key && result?.key === key && result.attempt === attempt ? result : null;
  return { value: match?.value, error: match?.error, loading: Boolean(key && !match), retry: () => setAttempt(n => n + 1) };
}

export function formatRouteMiles(miles) {
  return miles.toLocaleString('en-US', { maximumFractionDigits: miles < 1 ? 1 : 0 }) + ' mi';
}

export function useQuoteRoute(pickupQuery, deliveryQuery) {
  const [placeCache] = useState(() => new Map());
  const resolvePlace = useCallback((query, signal) => geocode(query, signal, placeCache), [placeCache]);
  const pickup = useRequest(pickupQuery, resolvePlace);
  const delivery = useRequest(deliveryQuery, resolvePlace);
  const waypoints = pickup.value && delivery.value
    ? [pickup.value, delivery.value].map(({ coords: [lat, lng] }) => lng + ',' + lat).join(';')
    : '';
  const route = useRequest(waypoints, drive);
  return { pickup, delivery, route };
}
