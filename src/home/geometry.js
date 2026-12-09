// A cubic B-spline through the measured travel corridor. Consecutive segments
// share first and second derivatives. Downward-ordered controls keep scroll
// distance monotonic, including through the broad cross-page sweeps.
const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const knot = (a, b, c) => mix(b, mix(a, c, .5), 1 / 3);

export function buildRoute(points) {
  if (points.length < 2) return null;
  const last = points.length - 1;
  const controls = [mix(points[0], points[1], -1), ...points, mix(points[last], points[last - 1], -1)];
  const segs = [];
  for (let i = 1; i < controls.length - 2; i++) {
    const a = controls[i], b = controls[i + 1];
    segs.push([knot(controls[i - 1], a, b), mix(a, b, 1 / 3), mix(a, b, 2 / 3), knot(a, b, controls[i + 2])]);
  }
  const d = `M${r(points[0].x)} ${r(points[0].y)} ` + segs.map(([, c1, c2, b]) => `C${r(c1.x)} ${r(c1.y)} ${r(c2.x)} ${r(c2.y)} ${r(b.x)} ${r(b.y)}`).join(' ');

  // Sample densely; store cumulative length, position and heading.
  const samples = [];
  let len = 0, prev = null;
  const STEPS = 120;
  for (const s of segs) {
    for (let k = prev ? 1 : 0; k <= STEPS; k++) {
      const t = k / STEPS;
      const p = bez(s, t);
      if (prev) len += Math.hypot(p.x - prev.x, p.y - prev.y);
      const tan = bezTangent(s, t);
      samples.push({ len, x: p.x, y: p.y, angle: Math.atan2(tan.y, tan.x) });
      prev = p;
    }
  }
  // Enforce monotonic y for the lookup (guards against tiny numeric dips).
  let maxY = -Infinity;
  for (const s of samples) { maxY = Math.max(maxY, s.y); s.key = maxY; }
  return { d, samples, length: len, start: samples[0], end: samples[samples.length - 1] };
}

/** Distance along the route whose point sits at page-relative y. */
export function lengthAtY(route, y) {
  const s = route.samples;
  if (y <= s[0].key) return 0;
  if (y >= s[s.length - 1].key) return route.length;
  let lo = 0, hi = s.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (s[mid].key < y) lo = mid; else hi = mid;
  }
  const a = s[lo], b = s[hi];
  const t = b.key === a.key ? 0 : (y - a.key) / (b.key - a.key);
  return a.len + (b.len - a.len) * t;
}

/** Position and heading at a distance along the route. */
export function pointAt(route, len) {
  const s = route.samples;
  if (len <= 0) return s[0];
  if (len >= route.length) return s[s.length - 1];
  let lo = 0, hi = s.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (s[mid].len < len) lo = mid; else hi = mid;
  }
  const a = s[lo], b = s[hi];
  const t = (len - a.len) / (b.len - a.len || 1);
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, angle: lerpAngle(a.angle, b.angle, t) };
}

function bez([p0, p1, p2, p3], t) {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}
function bezTangent([p0, p1, p2, p3], t) {
  const u = 1 - t;
  return {
    x: 3 * u * u * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * u * u * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  };
}
function lerpAngle(a, b, t) {
  let d = b - a;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d < -Math.PI) d += 2 * Math.PI;
  return a + d * t;
}
const r = n => Math.round(n * 10) / 10;
