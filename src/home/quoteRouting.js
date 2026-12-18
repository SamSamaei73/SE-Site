import { useCallback, useEffect, useMemo, useState } from 'react';

const ZIP_API = 'https://api.zippopotam.us/us/';
const ROUTER = 'https://router.project-osrm.org';
const ZIP_FALLBACK = 'https://nominatim.openstreetmap.org/search';
const ZIP_NOT_FOUND = "We couldn't locate this ZIP Code. Please check the number or contact support.";
const ZIP_NO_LOCATION = 'This ZIP Code has no map location, such as a PO box ZIP. Please contact support.';
const ZIP_UNAVAILABLE = 'ZIP Code lookup is temporarily unavailable.';
const NO_ROAD = 'No nearby driving point could be verified for this location.';
const NO_ROUTE = 'No supported driving route was found between these locations.';

// Confirmed answers (no match, no route) are final; outages and network errors can be retried.
function failure(message, retryable = false) {
  return Object.assign(new Error(message), { retryable });
}

async function readJson(url, signal, missing, unavailable) {
  let response;
  try {
    response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
    if (response.ok) return await response.json();
  } catch {
    throw failure(unavailable, true);
  }
  throw [400, 404].includes(response.status) ? failure(missing) : failure(unavailable, true);
}

function validPoint(point) {
  return Array.isArray(point) && Number.isFinite(point[0]) && Math.abs(point[0]) <= 180
    && Number.isFinite(point[1]) && Math.abs(point[1]) <= 90;
}

const toPoint = (lng, lat) => [lng, lat].map(v => v == null || String(v).trim() === '' ? NaN : Number(v));

// Primary: Zippopotam. Returns null for a confirmed no-match.
async function zippopotam(zip, signal) {
  let data;
  try {
    data = await readJson(ZIP_API + zip, signal, ZIP_NOT_FOUND, ZIP_UNAVAILABLE);
  } catch (err) {
    if (err.retryable) throw err;
    return null;
  }
  const record = data.places?.[0];
  if (data['post code'] !== zip || data['country abbreviation'] !== 'US'
      || !record?.['place name'] || !record['state abbreviation']) return null;
  return { zip, label: record['place name'] + ', ' + record['state abbreviation'], point: toPoint(record.longitude, record.latitude) };
}

// Fallback: the OpenStreetMap geocoder the original site used, as one exact postal-code
// query (never autocomplete). Only an exact US postcode counts, never a nearby one.
async function nominatim(zip, signal) {
  const url = ZIP_FALLBACK + '?format=jsonv2&addressdetails=1&limit=5&countrycodes=us&accept-language=en-US&postalcode=' + zip;
  const results = await readJson(url, signal, ZIP_NOT_FOUND, ZIP_UNAVAILABLE);
  const match = Array.isArray(results) && results.find(r => r.address?.country_code === 'us'
    && String(r.address.postcode || '').split(/[-\s]/)[0] === zip);
  if (!match) return null;
  const a = match.address;
  const state = (a['ISO3166-2-lvl4'] || '').replace(/^US-/, '') || a.state;
  const place = a.city || a.town || a.village || a.hamlet || a.suburb || a.county;
  return { zip, label: (place ? place + ', ' : 'ZIP ' + zip + ', ') + state, point: toPoint(match.lon, match.lat) };
}

async function lookupZip(zip, signal) {
  let primary, primaryDown;
  try { primary = await zippopotam(zip, signal); } catch (err) { primaryDown = err; }
  if (primary && validPoint(primary.point)) return primary;
  // No record, no coordinates, or the primary is down: ask the fallback for this exact ZIP.
  let fallback;
  try { fallback = await nominatim(zip, signal); } catch (err) {
    // Unconfirmed while the fallback is down (unless the primary already said no match).
    if (primaryDown || primary) throw err;
  }
  if (fallback && validPoint(fallback.point)) return primary ? { ...primary, point: fallback.point } : fallback;
  if (primary) throw failure(ZIP_NO_LOCATION);
  throw failure(ZIP_NOT_FOUND);
}

async function nearestRoad(coordinates, signal) {
  const data = await readJson(ROUTER + '/nearest/v1/driving/' + coordinates + '?number=1',
    signal, NO_ROAD, 'The road lookup service is temporarily unavailable.');
  const road = data.waypoints?.[0];
  // Reject distant snaps, e.g. a postal point on an island with no mapped roads.
  if (data.code !== 'Ok' || !validPoint(road?.location) || !Number.isFinite(road.distance)
      || road.distance < 0 || road.distance > 10000) throw failure(NO_ROAD);
  return road.location;
}

// Route from the ZIP points themselves, as the original site's Leaflet Routing
// Machine did, and let OSRM pick a road it can drive both ways. Forcing the route
// through the /nearest snap failed in dense downtowns (Chicago Loop, Detroit):
// /nearest can return a one-way, ramp or service fragment that cannot be left or
// reached in the needed direction, so OSRM answered NoRoute.
async function drive(key, signal) {
  const coordinates = key.slice(key.lastIndexOf('|') + 1);
  const url = ROUTER + '/route/v1/driving/' + coordinates + '?overview=full&geometries=geojson&steps=false';
  const data = await readJson(url, signal, NO_ROUTE, 'The driving route service is temporarily unavailable.');
  const route = data.routes?.[0];
  const line = route?.geometry?.coordinates;
  const stops = data.waypoints?.map(waypoint => waypoint?.location);
  // GeoJSON line vertices may be rounded to five decimals by OSRM.
  const matches = (point, expected) => validPoint(point)
    && Math.abs(point[0] - expected[0]) < 0.00002 && Math.abs(point[1] - expected[1]) < 0.00002;
  if (data.code !== 'Ok' || route?.geometry?.type !== 'LineString' || !Array.isArray(line) || line.length < 2
      || !line.every(validPoint) || !Number.isFinite(route.distance) || route.distance < 0
      || stops?.length !== 2 || !stops.every(validPoint)
      // Same 10 km limit as the per-ZIP road check.
      || !data.waypoints.every(waypoint => Number.isFinite(waypoint.distance) && waypoint.distance >= 0 && waypoint.distance <= 10000)
      || !matches(line[0], stops[0]) || !matches(line.at(-1), stops[1])) throw failure(NO_ROUTE);
  return { points: line.map(([lng, lat]) => [lat, lng]), stops, miles: route.distance / 1609.344 };
}

// An edit hides the old result on that render, even if a cancelled request completes later.
function useRequest(key, request) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!key) { setResult(null); return; }
    const controller = new AbortController();
    let current = true;
    const timeout = setTimeout(() => controller.abort(), 15000);
    request(key, controller.signal).then(
      value => { if (current) setResult({ key, attempt, value }); },
      err => { if (current) setResult({ key, attempt, error: err.message, retryable: err.retryable !== false }); },
    ).finally(() => clearTimeout(timeout));
    return () => { current = false; controller.abort(); clearTimeout(timeout); };
  }, [key, request, attempt]);

  const match = key && result?.key === key && result.attempt === attempt ? result : null;
  // Retry only where another attempt can change the answer.
  const retry = match?.error && !match.retryable ? undefined : () => setAttempt(n => n + 1);
  return { value: match?.value, error: match?.error, loading: Boolean(key && !match), retry };
}

// Accepts a five-digit ZIP or ZIP+4 (12345-6789, 12345 6789, 123456789); returns the five digits.
export function zipFromInput(input) {
  const match = /^(\d{5})(?:[-\s]?\d{4})?$/.exec(input.trim());
  return match ? match[1] : '';
}

const CITY_NOT_FOUND = "We couldn't locate this city. Choose another suggestion or enter a ZIP Code.";

// A city picked from the instant list: one structured lookup on selection,
// as the Nominatim usage policy allows (no per-keystroke queries).
async function lookupCity(name, state, signal) {
  const url = ZIP_FALLBACK + '?format=jsonv2&addressdetails=1&limit=5&countrycodes=us&accept-language=en-US'
    + '&city=' + encodeURIComponent(name) + '&state=' + encodeURIComponent(state);
  const results = await readJson(url, signal, CITY_NOT_FOUND, 'Location lookup is temporarily unavailable.');
  const match = Array.isArray(results) && results.find(r => r.address?.country_code === 'us'
    && (r.address['ISO3166-2-lvl4'] || '') === 'US-' + state);
  const point = match && toPoint(match.lon, match.lat);
  if (!validPoint(point)) throw failure(CITY_NOT_FOUND);
  const zip = /^\d{5}/.test(match.address.postcode || '') ? match.address.postcode.slice(0, 5) : '';
  return { label: name + ', ' + state, point, city: name, state, zip };
}

async function resolveStop(key, signal) {
  if (key.startsWith('zip:')) {
    const found = await lookupZip(key.slice(4), signal);
    const [city, state] = found.label.split(', ');
    return { ...found, id: key, city, state };
  }
  const [name, state] = key.slice(5).split('|');
  return { ...await lookupCity(name, state, signal), id: key };
}

// A stop is a chosen suggestion (`place`) or a typed ZIP Code.
function stopKey(text, place) {
  if (place?.point) return '';
  if (place?.kind === 'city') return place.id;
  const zip = zipFromInput(text);
  return zip ? 'zip:' + zip : '';
}

function useStop(text, place, resolve) {
  const trimmed = text.trim();
  const key = stopKey(trimmed, place);
  const lookup = useRequest(key, resolve);
  const chosen = useMemo(() => place?.point ? { ...place, point: place.point } : null, [place]);
  const value = chosen || lookup.value;
  const road = useRequest(value?.point.join(',') || '', nearestRoad);
  const pin = useMemo(() => road.value && value && ({
    label: value.label, coords: [road.value[1], road.value[0]],
  }), [road.value, value]);
  // Free text that is neither a chosen suggestion nor a ZIP Code.
  const unchosen = trimmed && !place && !key && !/^\d{1,5}([-\s]?\d{0,4})?$/.test(trimmed);
  const partialZip = /^\d{1,4}$/.test(trimmed) || /^\d{5}[-\s]?\d{1,3}$/.test(trimmed);
  const error = lookup.error || road.error;
  return {
    value, pin, point: road.value, error,
    pending: unchosen ? 'Choose a location from the suggestions.' : partialZip ? 'Enter a five-digit US ZIP Code.' : '',
    loading: Boolean(key && lookup.loading) || Boolean(value && road.loading),
    retry: lookup.error ? lookup.retry : road.retry,
  };
}

export function formatRouteMiles(miles) {
  return miles.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' miles';
}

// Stops resolve as soon as they are chosen; the road route waits for Calculate (`armed`).
export function useQuoteRoute(pickupText, pickupPlace, deliveryText, deliveryPlace, armed) {
  const [cache] = useState(() => new Map());
  const resolve = useCallback(async (key, signal) => {
    if (!cache.has(key)) cache.set(key, await resolveStop(key, signal));
    return cache.get(key);
  }, [cache]);
  const pickup = useStop(pickupText, pickupPlace, resolve);
  const delivery = useStop(deliveryText, deliveryPlace, resolve);
  const key = armed && pickup.point && delivery.point
    ? pickup.value.id + '/' + delivery.value.id + '|' + pickup.value.point.join(',') + ';' + delivery.value.point.join(',') : '';
  const route = useRequest(key, drive);
  // Pins sit where the drawn route starts and ends once there is one.
  const stops = route.value?.stops;
  const pickupPin = useMemo(() => stops && pickup.pin ? { ...pickup.pin, coords: [stops[0][1], stops[0][0]] } : pickup.pin, [stops, pickup.pin]);
  const deliveryPin = useMemo(() => stops && delivery.pin ? { ...delivery.pin, coords: [stops[1][1], stops[1][0]] } : delivery.pin, [stops, delivery.pin]);
  return { pickup: { ...pickup, pin: pickupPin }, delivery: { ...delivery, pin: deliveryPin }, route: { ...route, armed: Boolean(key) } };
}
