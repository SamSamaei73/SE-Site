// Christmas layer artwork (temporary, src/seasonal/). Builds transparent snow-cap
// overlays that sit exactly over existing artwork, which is never modified:
// - header logo, header van and pallet: snow on the upper edges of each cutout;
// - the homepage's departing van cutout: snow on its roof edge;
// - the homepage warehouse plate and the Shipper page plate: snow on the dock seal
//   headers, wall lamps and the vans' roofs.
// Caps follow each shape's own top contour, so they match its perspective; they thin
// out on steep edges, where snow would not settle.
//   node scripts/build-christmas-assets.mjs   (-> public/assets/seasonal/christmas/)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { parkedVanBox } from './parked-van.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'public/assets/seasonal/christmas');
fs.mkdirSync(out, { recursive: true });

// Smooth, deterministic variation in drift depth along an edge.
const drift = (x, seed) => 0.78 + 0.16 * Math.sin(x * 0.21 + seed) + 0.1 * Math.sin(x * 0.057 + seed * 2.3) + 0.06 * Math.sin(x * 0.83 + seed * 5.1);

function paintCap(px, W, x, y, t) {
  // Snow sits on the edge: mostly above it, a little over it. Bright on top,
  // cool shadow on its underside, soft antialiased crown.
  const top = y - t * 0.62, bottom = y + t * 0.38;
  for (let yy = Math.floor(top); yy <= Math.ceil(bottom); yy++) {
    if (yy < 0) continue;
    const cover = Math.max(0, Math.min(1, yy + 1 - top)) * Math.max(0, Math.min(1, bottom - yy));
    if (cover <= 0) continue;
    const k = (yy - top) / Math.max(1, bottom - top); // 0 at the crown, 1 underneath
    const r = Math.round(255 - 46 * k * k), g = Math.round(255 - 34 * k * k), b = Math.round(255 - 18 * k * k);
    const i = (yy * W + x) * 4;
    const a = Math.round(255 * cover);
    if (a > px[i + 3]) { px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a; }
  }
}

// edges: per column, the y of each upper edge, from which caps are drawn.
function capsLayer(W, H, edges, thick, seed, slopeLimit = 1.1) {
  const px = Buffer.alloc(W * H * 4);
  for (let x = 2; x < W - 2; x++) for (const y of edges[x] || []) {
    const near = (dx) => (edges[x + dx] || []).reduce((best, v) => Math.abs(v - y) < Math.abs(best - y) ? v : best, Infinity);
    const l = near(-2), r = near(2);
    if (!Number.isFinite(l) || !Number.isFinite(r)) continue;
    const slope = Math.abs(r - l) / 4;
    const settle = Math.max(0, Math.min(1, 1 - (slope - 0.35) / slopeLimit));
    const t = thick * settle * drift(x, seed);
    if (t > 0.6) paintCap(px, W, x, y, t);
  }
  return px;
}

// Upper edges of an alpha cutout: transparent above, opaque below.
async function alphaEdges(file, { maxY = 1, first = true } = {}) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const edges = [];
  for (let x = 0; x < W; x++) {
    const list = [];
    const a = y => y < 0 || y >= H ? 0 : data[(y * W + x) * 4 + 3];
    for (let y = 0; y < H * maxY; y++) {
      // A real upper surface: clear above (or the image's top), solid for a few px below.
      if (a(y) >= 128 && a(y - 1) < 128 && a(y - 3) < 128 && a(y + 3) >= 128 && a(y + 5) >= 128) {
        list.push(y);
        if (first) break;
      }
    }
    edges[x] = list;
  }
  return { W, H, edges };
}

// Cutout overlays get PAD transparent rows on top, for snow above the image's first
// row; the CSS layer extends that far above the artwork (src/seasonal/christmas.css).
export const PAD = 8;
async function cutoutCaps(src, dest, opts) {
  const { W, H, edges } = await alphaEdges(src, opts);
  const px = capsLayer(W, H + PAD, edges.map(list => list.map(y => y + PAD)), opts.thick, opts.seed);
  await sharp(px, { raw: { width: W, height: H + PAD, channels: 4 } }).blur(0.45).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(out, dest));
  console.log('wrote', dest);
  return px;
}

const header = path.join(root, 'public/assets/header');
const scene = path.join(root, 'public/assets/home/scene');
await cutoutCaps(path.join(header, 'logo.webp'), 'logo-snow.webp', { maxY: 0.62, thick: 7, seed: 1 });
await cutoutCaps(path.join(header, 'van.webp'), 'van-snow.webp', { thick: 9, seed: 2 });
await cutoutCaps(path.join(header, 'pallet.webp'), 'pallet-snow.webp', { thick: 9, seed: 3 });
await cutoutCaps(path.join(scene, 'van-departure-front.webp'), 'van-departure-front-snow.webp', { thick: 6, seed: 4 });

// Plate overlays (1536 x 864): dark seal headers and lamps under light wall, the
// far-right van's roof against the lawn, and the parked cutout vans' roofs.
async function plateCaps(platePath, vans, dest) {
  const { data, info } = await sharp(platePath).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const lum = (x, y) => { const i = (y * W + x) * 3; return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]; };
  const edges = Array.from({ length: W }, () => []);
  for (let x = 0; x < W; x++) for (let y = 120; y < 430; y++) {
    // Dark fittings (seal headers, lamps) under the light wall.
    if (lum(x, y) < 72 && lum(x, y + 2) < 72 && lum(x, y - 2) > 118 && lum(x, y - 3) > 118) edges[x].push(y);
  }
  for (let x = 1125; x < 1370; x++) for (let y = 340; y < 470; y++) {
    // The van on the driveway: its white roof below the darker lawn.
    if (lum(x, y) > 196 && lum(x, y + 2) > 196 && lum(x, y - 3) < 165) { edges[x].push(y); break; }
  }
  const px = capsLayer(W, H, edges, 4.2, 7);
  const composites = [];
  for (const box of vans) {
    const pad = Math.round(PAD * box.height / 302); // the cutout is 302 px tall
    const cap = await sharp(path.join(out, 'van-departure-front-snow.webp')).resize(box.width, box.height + pad).png().toBuffer();
    composites.push({ input: cap, left: box.left, top: box.top - pad });
  }
  await sharp(px, { raw: { width: W, height: H, channels: 4 } }).blur(0.45).composite(composites)
    .webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(out, dest));
  console.log('wrote', dest);
}

// Bay 4's van is baked into both plates; bay 3's only into the Shipper plate (the
// homepage's departing van is a separate layer with its own overlay above).
const S = 0.93, bay4 = (x, y) => [787 + (x - 609) * S, 217 + (y - 232) * S];
await plateCaps(path.join(root, 'assets-src/scenery/dock-departure.png'), [await parkedVanBox(bay4, S)], 'dock-departure-snow.webp');
await plateCaps(path.join(root, 'public/assets/pages/shipper-dock-1536.webp'), [await parkedVanBox(bay4, S), await parkedVanBox()], 'shipper-dock-snow.webp');
