import { useCallback, useEffect, useMemo, useState } from 'react';

const ZIP_API = 'https://api.zippopotam.us/us/';
const ROUTER = 'https://router.project-osrm.org';
const ZIP_NOT_FOUND = 'No exact US ZIP match was found.';
const NO_ROAD = 'No nearby driving point could be verified for this ZIP.';
const NO_ROUTE = 'No supported driving route was found between these ZIPs.';

async function readJson(url, signal, missing, unavailable) {
  let response;
  try {
    response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
    if (response.ok) return await response.json();
  } catch {
    throw new Error(unavailable);
  }
  throw new Error([400, 404].includes(response.status) ? missing : unavailable);
}

function validPoint(point) {
  return Array.isArray(point) && Number.isFinite(point[0]) && Math.abs(point[0]) <= 180
    && Number.isFinite(point[1]) && Math.abs(point[1]) <= 90;
}

async function lookupZip(zip, signal) {
  const data = await readJson(ZIP_API + zip, signal, ZIP_NOT_FOUND, 'The ZIP lookup service is unavailable.');
  const record = data.places?.[0];
  if (data['post code'] !== zip || data['country abbreviation'] !== 'US'
      || !record?.['place name'] || !record['state abbreviation']) throw new Error(ZIP_NOT_FOUND);
  const point = [record.longitude, record.latitude].map(v => v == null || String(v).trim() === '' ? NaN : Number(v));
  if (!validPoint(point)) throw new Error(NO_ROAD);
  return { zip, label: record['place name'] + ', ' + record['state abbreviation'], point };
}

async function nearestRoad(coordinates, signal) {
  const data = await readJson(ROUTER + '/nearest/v1/driving/' + coordinates + '?number=1',
    signal, NO_ROAD, 'The road lookup service is unavailable.');
  const road = data.waypoints?.[0];
  // Reject distant snaps, e.g. a postal point on an island with no mapped roads.
  if (data.code !== 'Ok' || !validPoint(road?.location) || !Number.isFinite(road.distance)
      || road.distance < 0 || road.distance > 10000) throw new Error(NO_ROAD);
  return road.location;
}

async function drive(key, signal) {
  const [, coordinates] = key.split('|');
  const url = ROUTER + '/route/v1/driving/' + coordinates
    + '?overview=full&geometries=geojson&steps=false&radiuses=5;5';
  const data = await readJson(url, signal, NO_ROUTE, 'The driving route service is unavailable.');
  const route = data.routes?.[0];
  const line = route?.geometry?.coordinates;
  const requested = coordinates.split(';').map(pair => pair.split(',').map(Number));
  // GeoJSON line vertices may be rounded to five decimals by OSRM.
  const matches = (point, expected) => validPoint(point)
    && Math.abs(point[0] - expected[0]) < 0.00002 && Math.abs(point[1] - expected[1]) < 0.00002;
  if (data.code !== 'Ok' || route?.geometry?.type !== 'LineString' || !Array.isArray(line) || line.length < 2
      || !line.every(validPoint) || !Number.isFinite(route.distance) || route.distance < 0
      || !requested.every((point, i) => matches(data.waypoints?.[i]?.location, point))
      || !matches(line[0], requested[0]) || !matches(line.at(-1), requested[1])) throw new Error(NO_ROUTE);
  return { points: line.map(([lng, lat]) => [lat, lng]), miles: route.distance / 1609.344 };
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
      err => { if (current) setResult({ key, attempt, error: err.message }); },
    ).finally(() => clearTimeout(timeout));
    return () => { current = false; controller.abort(); clearTimeout(timeout); };
  }, [key, request, attempt]);

  const match = key && result?.key === key && result.attempt === attempt ? result : null;
  return { value: match?.value, error: match?.error, loading: Boolean(key && !match), retry: () => setAttempt(n => n + 1) };
}

function useStop(input, resolveZip) {
  const zip = input.trim();
  const formatError = zip && !/^\d{1,5}$/.test(zip) ? 'Enter an exact five-digit US ZIP code.' : '';
  const lookup = useRequest(/^\d{5}$/.test(zip) ? zip : '', resolveZip);
  const road = useRequest(lookup.value?.point.join(',') || '', nearestRoad);
  const pin = useMemo(() => road.value && lookup.value && ({
    label: lookup.value.label, coords: [road.value[1], road.value[0]],
  }), [road.value, lookup.value]);
  return {
    ...lookup, pin, point: road.value, loading: lookup.loading || road.loading,
    error: formatError || lookup.error || road.error,
    retry: formatError ? undefined : lookup.error ? lookup.retry : road.retry,
  };
}

export function formatRouteMiles(miles) {
  return miles.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' miles';
}

export function useQuoteRoute(pickupQuery, deliveryQuery) {
  const [cache] = useState(() => new Map());
  const resolveZip = useCallback(async (zip, signal) => {
    if (!cache.has(zip)) cache.set(zip, await lookupZip(zip, signal));
    return cache.get(zip);
  }, [cache]);
  const pickup = useStop(pickupQuery, resolveZip);
  const delivery = useStop(deliveryQuery, resolveZip);
  const key = pickup.point && delivery.point
    ? pickup.value.zip + '/' + delivery.value.zip + '|' + pickup.point.join(',') + ';' + delivery.point.join(',') : '';
  const route = useRequest(key, drive);
  return { pickup, delivery, route };
}
