// Illustrative network coverage around major freight hubs. These are not
// vehicles, carriers, GPS positions or availability: they only show where the
// marketplace serves lanes. [lat, lng, count, inland offset direction].
const HUBS = [
  ['Chicago', 41.88, -87.72, 9, [0, -1]], ['Detroit', 42.36, -83.12, 4, [0, -1]], ['New York', 40.74, -74.17, 5, [0, -1]],
  ['Atlanta', 33.75, -84.39, 5, [0, 0]], ['Dallas', 32.78, -96.80, 5, [0, 0]], ['Houston', 29.76, -95.37, 4, [1, -1]],
  ['Miami', 25.82, -80.33, 3, [1, -1]], ['Los Angeles', 34.03, -118.15, 5, [0, 1]], ['Indianapolis', 39.77, -86.16, 3, [0, 0]],
  ['Columbus', 39.96, -83.00, 3, [0, 0]], ['Memphis', 35.15, -90.00, 3, [0, 1]], ['Louisville', 38.22, -85.72, 2, [0, 0]],
  ['Nashville', 36.16, -86.78, 3, [0, 0]], ['Charlotte', 35.23, -80.84, 3, [0, 0]], ['Philadelphia', 39.97, -75.20, 3, [0, -1]],
  ['Kansas City', 39.08, -94.58, 3, [0, 0]], ['St. Louis', 38.63, -90.27, 3, [0, -1]], ['Denver', 39.74, -104.99, 3, [0, 0]],
  ['Phoenix', 33.45, -112.07, 3, [0, 0]], ['Salt Lake City', 40.72, -111.92, 2, [-1, 0]], ['Seattle', 47.55, -122.25, 2, [0, 1]],
  ['Minneapolis', 44.98, -93.27, 3, [0, 0]], ['Milwaukee', 43.03, -87.97, 2, [0, -1]], ['Cleveland', 41.45, -81.70, 2, [-1, 0]],
  ['Pittsburgh', 40.44, -80.00, 2, [0, 0]], ['Orlando', 28.54, -81.38, 2, [0, 0]], ['Jacksonville', 30.33, -81.72, 2, [0, -1]],
  ['San Antonio', 29.42, -98.49, 2, [0, 0]], ['Laredo', 27.53, -99.48, 2, [1, 1]], ['El Paso', 31.80, -106.40, 1, [1, 1]],
  ['Las Vegas', 36.17, -115.14, 2, [0, 0]], ['Oakland', 37.78, -122.20, 2, [0, 1]], ['Portland', 45.52, -122.62, 1, [0, 1]],
  ['Boston', 42.36, -71.12, 2, [0, -1]], ['Baltimore', 39.30, -76.66, 2, [0, -1]], ['Cincinnati', 39.10, -84.51, 2, [0, 0]],
  ['Oklahoma City', 35.47, -97.52, 2, [0, 0]], ['Omaha', 41.26, -95.96, 1, [0, 0]], ['Albuquerque', 35.08, -106.65, 1, [0, 0]],
  ['Raleigh', 35.78, -78.64, 2, [0, 0]], ['Richmond', 37.54, -77.44, 1, [0, 0]], ['Buffalo', 42.89, -78.85, 1, [0, 1]],
];

export const VEHICLES = [
  { type: 'cargo-van-low', image: 'van-low-roof', name: 'Cargo van' },
  { type: 'cargo-van-high', image: 'van-high-roof', name: 'High-roof cargo van' },
  { type: 'sprinter-extended', image: 'van-extended', name: 'Sprinter van' },
  { type: 'straight-12-16', image: 'truck-small', name: 'Straight truck' },
  { type: 'straight-17-20', image: 'truck-medium', name: 'Straight truck' },
  { type: 'straight-20-26', image: 'truck-large', name: 'Straight truck' },
];

// Deterministic placement, so the map never pretends to "move" real vehicles.
function scatter(seed) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export const NETWORK = HUBS.flatMap(([hub, lat, lng, count, [dLat, dLng]], h) =>
  Array.from({ length: count }, (_, i) => {
    const r = i === 0 ? 0 : .05 + scatter(h * 31 + i) * .16;
    const a = scatter(h * 17 + i * 7) * Math.PI * 2;
    const lean = i === 0 ? 0 : .06;
    const vehicle = VEHICLES[(h * 5 + i * 2) % VEHICLES.length];
    return {
      id: hub + '-' + i, hub,
      coords: [lat + Math.sin(a) * r * .8 + dLat * lean, lng + Math.cos(a) * r + dLng * lean],
      ...vehicle,
    };
  }));

export function milesBetween([lat1, lng1], [lat2, lng2]) {
  const rad = Math.PI / 180;
  const a = Math.sin((lat2 - lat1) * rad / 2) ** 2
    + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin((lng2 - lng1) * rad / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}
