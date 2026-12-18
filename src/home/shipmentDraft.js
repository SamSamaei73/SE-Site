import { SIGN_IN_URL, SIGN_UP_URL, SUPPORT_URL } from './links.js';

// Website equipment values -> the web app's vehicle_type codes
// (backend/app/schemas/enums.py VehicleType in the Smart Expedite app repo).
export const VEHICLE_CODES = {
  'cargo-van-low': 'CARGO_VAN_LOW', 'cargo-van-high': 'CARGO_VAN_HIGH', 'sprinter-extended': 'SPRINTER_VAN',
  'straight-12-16': 'STRAIGHT_TRUCK_12_16', 'straight-17-20': 'STRAIGHT_TRUCK_17_20', 'straight-20-26': 'STRAIGHT_TRUCK_20_26',
};
// The app's booking equipment options (BookingEquipmentType).
export const REQUIREMENTS = [
  ['LIFT_GATE', 'Liftgate'], ['PALLET_JACK', 'Pallet jack'], ['DOCK_HIGH', 'Dock high'], ['DRIVER_ASSIST', 'Driver assist'],
];

function stop(prefix, place) {
  if (!place) return {};
  return {
    [prefix + 'Street1']: place.street || '', [prefix + 'City']: place.city || '', [prefix + 'State']: place.state || '',
    [prefix + 'Zip']: place.zip || '',
    [prefix + 'Lat']: place.point ? String(place.point[1]) : '', [prefix + 'Lon']: place.point ? String(place.point[0]) : '',
  };
}

// Shaped like the web app's StartBooking form state, so the app can prefill it.
export function buildDraft(values, routing) {
  const groups = values.length || values.width || values.height
    ? [{ count: Number(values.pieces) || 1, length: values.length, width: values.width, height: values.height }] : [];
  return {
    v: 1, source: 'website-calculator',
    form: {
      ...stop('pickup', routing.pickup.value), ...stop('delivery', routing.delivery.value),
      vehicle: VEHICLE_CODES[values.equipment] || '',
      pickupDate: values.date || '', pickupTime: values.time || '',
      weight: values.weight || '', numberOfPieces: values.pieces || '',
      itemGroups: groups, equipment: values.requirements || [],
      specialInstructions: values.notes || '',
    },
    miles: routing.route.value ? Math.round(routing.route.value.miles * 10) / 10 : null,
  };
}

// The draft rides in the URL fragment: browsers never send it to a server or in
// a Referer header. The app reads `se_draft` from the hash (see
// docs/live-calculator-integration.md).
function withDraft(url, draft) {
  const json = JSON.stringify(draft);
  const encoded = btoa(String.fromCharCode(...new TextEncoder().encode(json)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return url + '#se_draft=' + encoded;
}

// Sign up, where the visitor picks the account type; never the shipper-only form.
export const registerUrl = draft => withDraft(SIGN_UP_URL, draft);
export const signInUrl = draft => withDraft(SIGN_IN_URL, draft);

export function supportEmailUrl(summary) {
  const body = summary.join('\n') + '\n\nName:\nCompany:\nPhone:\n';
  return SUPPORT_URL + '?subject=' + encodeURIComponent('Truck request') + '&body=' + encodeURIComponent(body);
}
