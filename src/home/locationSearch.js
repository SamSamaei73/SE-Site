import { STATES, STATE_CODES, US_CITIES } from './usPlaces.js';

// Type-ahead for US places and street addresses. Photon is the OpenStreetMap
// search engine built for autocomplete (Nominatim's usage policy forbids it).
// Results are limited to the United States by country code, never by the
// visitor's own location.
const PHOTON = 'https://photon.komoot.io/api/';
const US_BOX = '-171,18,-65,72';
const KEEP = new Set(['city', 'town', 'village', 'hamlet', 'locality', 'district', 'house', 'street', 'postcode']);

const fold = text => text.toLowerCase().replace(/\./g, '').replace(/\s+/g, ' ').trim();

// "chicago il", "chicago, il", "chicago illinois" -> name + optional state code.
function splitCityState(query) {
  const q = fold(query).replace(/,/g, ' ').replace(/\s+/g, ' ').trim();
  const words = q.split(' ');
  if (words.length > 1) {
    const last = words.at(-1).toUpperCase();
    if (STATE_CODES.has(last)) return { name: words.slice(0, -1).join(' '), state: last };
    for (const [full, code] of Object.entries(STATES)) {
      const f = full.toLowerCase();
      if (q.endsWith(' ' + f) && q.length > f.length + 1) return { name: q.slice(0, -f.length - 1).trim(), state: code };
    }
  }
  return { name: q, state: '' };
}

export function localCities(query, limit = 6) {
  const { name, state } = splitCityState(query);
  if (!name) return [];
  const prefix = [], word = [];
  for (const city of US_CITIES) {
    if (state && city.state !== state) continue;
    if (city.search.startsWith(name)) prefix.push(city);
    else if (name.length > 2 && city.search.includes(' ' + name)) word.push(city);
    if (prefix.length >= limit) break;
  }
  return [...prefix, ...word].slice(0, limit).map(city => ({
    id: 'city:' + city.name + '|' + city.state,
    kind: 'city',
    primary: city.name + ', ' + city.state,
    secondary: 'City',
    label: city.name + ', ' + city.state,
    city: city.name, state: city.state,
  }));
}

function fromPhoton(feature) {
  const p = feature.properties || {};
  const [lng, lat] = feature.geometry?.coordinates || [];
  if (p.countrycode !== 'US' || !KEEP.has(p.type) || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  const state = STATES[p.state] || '';
  if (!state) return null;
  const zip = /^\d{5}/.test(p.postcode || '') ? p.postcode.slice(0, 5) : '';
  if (p.type === 'house' || p.type === 'street') {
    const street = p.type === 'house'
      ? [p.housenumber, p.street].filter(Boolean).join(' ') || p.name
      : p.name;
    if (!street) return null;
    const city = p.city || p.town || p.village || p.district || p.county || '';
    const place = [city, state].filter(Boolean).join(', ') + (zip ? ' ' + zip : '');
    const named = p.type === 'house' && p.name && p.street && !p.name.includes(p.street) ? p.name : '';
    return {
      id: 'pt:' + lng.toFixed(6) + ',' + lat.toFixed(6), kind: p.type === 'house' ? 'address' : 'street',
      primary: named ? named + ' · ' + street : street, secondary: place,
      label: street + ', ' + place, point: [lng, lat], street: p.type === 'house' ? street : '', city, state, zip,
    };
  }
  if (p.type === 'postcode') return null; // ZIP Codes go through the ZIP lookup instead.
  const label = p.name + ', ' + state;
  return {
    id: 'pt:' + lng.toFixed(6) + ',' + lat.toFixed(6), kind: 'city', primary: label,
    secondary: p.county || 'City', label, point: [lng, lat], city: p.name, state, zip,
  };
}

export async function searchPhoton(query, signal) {
  const url = PHOTON + '?limit=15&lang=en&bbox=' + US_BOX + '&q=' + encodeURIComponent(query);
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Location search is temporarily unavailable.');
  const data = await response.json();
  return (data.features || []).map(fromPhoton).filter(Boolean);
}

// Merge instant city matches with remote results: cities first for short or
// name-like queries, addresses first once the query starts with a number.
export function mergeSuggestions(query, local, remote) {
  const addressLike = /^\d+\s+\S/.test(query.trim());
  const seen = new Set(local.map(item => fold(item.label)));
  const extra = [];
  for (const item of remote) {
    // One row per address: several businesses often share a street number.
    const key = fold(item.label);
    if (seen.has(key)) continue;
    seen.add(key);
    extra.push(item);
  }
  const cities = extra.filter(item => item.kind === 'city');
  const places = extra.filter(item => item.kind !== 'city');
  const list = addressLike ? [...places, ...local, ...cities] : [...local, ...cities, ...places];
  return list.slice(0, 7);
}

// Character ranges of the query's words at the start of words in the text.
export function highlight(text, query) {
  const words = fold(query).replace(/,/g, ' ').split(' ').filter(Boolean);
  const lower = text.toLowerCase();
  const marks = new Array(text.length).fill(false);
  for (const word of words) {
    let from = 0;
    while (from < lower.length) {
      const at = lower.indexOf(word, from);
      if (at < 0) break;
      if (at === 0 || /[\s,·-]/.test(lower[at - 1])) {
        for (let i = at; i < at + word.length; i++) marks[i] = true;
        break;
      }
      from = at + 1;
    }
  }
  const parts = [];
  for (let i = 0; i < text.length; i++) {
    const last = parts.at(-1);
    if (last && last.mark === marks[i]) last.text += text[i];
    else parts.push({ text: text[i], mark: marks[i] });
  }
  return parts;
}
