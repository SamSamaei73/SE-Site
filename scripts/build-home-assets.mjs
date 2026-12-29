// Builds the homepage's derived assets from the original sources.
//   node scripts/build-home-assets.mjs
// - Logo: the original Logo.jpg with its flat #EBEBEB backdrop converted to
//   transparency (colour-to-alpha). Artwork, lettering, colours and proportions
//   are untouched; the result is only trimmed to the artwork's bounding box.
// - App screenshots: the supplied phone captures (frames included) re-encoded
//   as WebP at their original aspect ratio.
// - QR codes: generated deterministically from the configured store URLs, then
//   decoded back with jsQR to prove they resolve to exactly those URLs.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import { APP_STORE_URL, GOOGLE_PLAY_URL } from '../src/home/links.js';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'public/assets/home');
fs.mkdirSync(out, { recursive: true });

// ---------------------------------------------------------------- logo
async function logo() {
  const src = path.join(root, 'public/assets/Logo.jpg');
  const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
  const bg = [235, 235, 235];
  const rgba = Buffer.alloc(info.width * info.height * 4);
  let minX = info.width, minY = info.height, maxX = 0, maxY = 0;
  for (let i = 0, p = 0; i < data.length; i += info.channels, p += 4) {
    const c = [data[i], data[i + 1], data[i + 2]];
    // GIMP-style colour-to-alpha against the backdrop colour.
    let a = 0;
    for (let k = 0; k < 3; k++) {
      const d = c[k] > bg[k] ? (c[k] - bg[k]) / (255 - bg[k]) : (bg[k] - c[k]) / bg[k];
      a = Math.max(a, d);
    }
    a = a < 0.04 ? 0 : Math.min(1, a); // JPEG noise on the backdrop
    for (let k = 0; k < 3; k++) rgba[p + k] = a ? Math.round(Math.min(255, Math.max(0, (c[k] - bg[k]) / a + bg[k]))) : 0;
    rgba[p + 3] = Math.round(a * 255);
    if (a > 0.2) {
      const x = (p / 4) % info.width, y = Math.floor(p / 4 / info.width);
      if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  const pad = 12;
  const box = { left: Math.max(0, minX - pad), top: Math.max(0, minY - pad) };
  box.width = Math.min(info.width, maxX + pad) - box.left;
  box.height = Math.min(info.height, maxY + pad) - box.top;
  const img = sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).extract(box);
  await img.clone().resize({ width: 480 }).png({ compressionLevel: 9 }).toFile(path.join(out, 'logo.png'));
  await img.clone().resize({ width: 480 }).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(out, 'logo.webp'));
  const m = await sharp(path.join(out, 'logo.webp')).metadata();
  console.log(`logo  ${m.width}x${m.height} (trimmed from ${info.width}x${info.height})`);
  return { width: m.width, height: m.height };
}

// ---------------------------------------------------------------- phones
// The supplied captures sit on a flat dark backdrop that is nearly the colour
// of the phone frame. A flood fill from the image border takes only backdrop
// pixels connected to the outside, so it stops at the phone's bright rim and
// never eats into the frame or screen. The 2-3px anti-aliased band between
// backdrop and rim becomes partial alpha, colour un-mixed from the backdrop.
// The UI is not touched; the result is trimmed to the phone's silhouette.
async function cutoutPhone(src, outBase, crop) {
  const raw = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data, info } = crop ? completeBezel(raw, crop) : raw;
  const { width: W, height: H } = info;
  const at = (x, y) => (y * W + x) * 4;
  const bg = [data[0], data[1], data[2]];
  const dist = i => Math.max(Math.abs(data[i] - bg[0]), Math.abs(data[i + 1] - bg[1]), Math.abs(data[i + 2] - bg[2]));
  const TOL = 4;
  const outside = new Uint8Array(W * H);
  const stack = [];
  for (let x = 0; x < W; x++) { stack.push(x, 0, x, H - 1); }
  for (let y = 0; y < H; y++) { stack.push(0, y, W - 1, y); }
  while (stack.length) {
    const y = stack.pop(), x = stack.pop();
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    const k = y * W + x;
    if (outside[k] || dist(at(x, y)) > TOL) continue;
    outside[k] = 1;
    stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
  }
  // Distance (in px, up to 4) from the outside region, for the edge band.
  const near = new Uint8Array(W * H).fill(255);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!outside[y * W + x]) continue;
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const d = Math.max(Math.abs(dx), Math.abs(dy));
      if (d < near[ny * W + nx]) near[ny * W + nx] = d;
    }
  }
  const out = Buffer.from(data);
  let minX = W, minY = H, maxX = 0, maxY = 0;
  const RIM = 70; // the rim reaches full brightness about here above the backdrop
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x, i = k * 4;
    let a = 1;
    if (outside[k]) a = 0;
    else if (near[k] <= 3) {
      // Anti-aliased band: how far this pixel has moved from the backdrop toward the rim.
      a = Math.min(1, dist(i) / (RIM - bg[0]));
    }
    if (a > 0 && a < 1) for (let c = 0; c < 3; c++) out[i + c] = Math.max(0, Math.min(255, Math.round((data[i + c] - (1 - a) * bg[c]) / a)));
    out[i + 3] = Math.round(a * 255);
    if (a > 0.05) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  const box = { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
  const img = sharp(out, { raw: { width: W, height: H, channels: 4 } }).extract(box);
  await img.clone().png({ compressionLevel: 9 }).toFile(`${outBase}.png`);
  await img.clone().webp({ quality: 90, alphaQuality: 100, smartSubsample: true }).toFile(`${outBase}.webp`);
  return { width: box.width, height: box.height, trimmed: `${W}x${H} -> ${box.width}x${box.height}` };
}

// A capture cropped a few pixels too tight loses the outer rim at the top and
// right. The bezel is symmetrical, so those pixels are restored by mirroring the
// intact left and bottom rims; the screen itself is never touched.
//   px: pixels missing on each side; sideRow: a row on the straight left side
//   clear of the buttons; straight: rows whose left edge may carry a button.
function completeBezel({ data, info }, { px, sideRow, straight }) {
  const { width: w, height: h } = info, W = w + px, H = h + px;
  const out = Buffer.alloc(W * H * 4);
  for (let y = 0; y < h; y++) {
    data.copy(out, (y + px) * W * 4, y * w * 4, (y + 1) * w * 4);
    const from = y >= straight[0] && y <= straight[1] ? sideRow : y;
    for (let i = 0; i < px; i++) {
      const s = (from * w + px - 1 - i) * 4;
      data.copy(out, ((y + px) * W + w + i) * 4, s, s + 4);
    }
  }
  for (let y = 0; y < px; y++) out.copy(out, y * W * 4, (H - 1 - y) * W * 4, (H - y) * W * 4);
  return { data: out, info: { ...info, width: W, height: H } };
}

async function phones() {
  const sources = {
    'app-shipper': process.env.SHIPPER_SHOT || path.join(process.env.HOME, 'Desktop/Screenshot 2026-12-29 at 11.54.51.png'),
    'app-carrier': process.env.CARRIER_SHOT || path.join(process.env.HOME, 'Desktop/Screenshot 2026-12-07 at 21.42.25.png'),
  };
  // The default shipper capture is cropped tight; an override is used as it is.
  const crops = process.env.SHIPPER_SHOT ? {} : { 'app-shipper': { px: 4, sideRow: 330, straight: [90, 560] } };
  const dims = {};
  for (const [name, src] of Object.entries(sources)) {
    if (!fs.existsSync(src)) throw new Error(`Missing app screenshot ${src}`);
    const r = await cutoutPhone(src, path.join(out, name), crops[name]);
    dims[name] = { width: r.width, height: r.height };
    console.log(`${name}  cutout ${r.trimmed}`);
  }
  return dims;
}

// ---------------------------------------------------------------- scenery
// Photographic layers from assets-src/scenery (see SOURCE.md). Plates are only
// re-encoded (never upscaled); trees are cut out of their white sheet; the lawn
// is colour-matched to the dock photo's grass and mirror-tiled so it has no seams.
async function scenery() {
  const srcDir = path.join(root, 'assets-src/scenery');
  const dir = path.join(out, 'scene');
  fs.mkdirSync(dir, { recursive: true });
  const meta = {};

  // Night variants are graded from the same pixels, so nothing moves when the
  // theme changes. Light positions are in source pixels (1536x864).
  const NIGHT_LIGHTS = {
    dock: {
      lamps: [[92, 268], [315, 247], [507, 230], [682, 214], [845, 199], [991, 186]].map(([x, y]) => ({ x, y, r: 70, i: 0.95 })),
      glows: [{ x: 312, y: 380, r: 120, i: 0.55 }, { x: 680, y: 290, r: 80, i: 0.35 }, { x: 842, y: 275, r: 75, i: 0.35 }],
      // Open bay 2, the two bays opened behind the vans, office glass.
      windows: [{ x0: 248, y0: 300, x1: 375, y1: 440, i: 0.85 }, { x0: 632, y0: 268, x1: 729, y1: 300, i: 0.6 }, { x0: 799, y0: 253, x1: 886, y1: 284, i: 0.6 }, { x0: 1140, y0: 40, x1: 1390, y1: 152, i: 0.3 }],
      red: [[688, 394], [767, 394], [854, 378], [928, 378], [1277, 470], [1352, 470]],
    },
    house: {
      lamps: [{ x: 708, y: 348, r: 85, i: 1 }, { x: 893, y: 366, r: 55, i: 0.7 }],
      glows: [{ x: 640, y: 455, r: 150, i: 0.35 }],
      windows: [[430, 182, 480, 254], [578, 174, 690, 254], [788, 174, 838, 244], [433, 341, 538, 410], [789, 320, 835, 390], [618, 338, 662, 438]].map(([x0, y0, x1, y1], k) => ({ x0, y0, x1, y1, i: k === 5 ? 0.25 : 0.8 })),
      red: [],
    },
  };
  const WARM = [255, 186, 104];

  async function nightOf(src, cfg) {
    const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    const out = Buffer.alloc(data.length);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      // Evening: much less light, cooler shadows, the sky band darkest.
      const sky = Math.max(0, 1 - y / (H * 0.22)) * 0.25;
      let R = r * (0.30 - sky * 0.4) + 6, G = g * (0.33 - sky * 0.4) + 9, B = b * (0.46 - sky * 0.3) + 20;
      for (const w of cfg.windows) {
        const fx = Math.min(x - w.x0, w.x1 - x), fy = Math.min(y - w.y0, w.y1 - y);
        if (fx > -3 && fy > -3) {
          const edge = Math.min(1, (Math.min(fx, fy) + 3) / 5);
          const k = w.i * edge * (0.55 + 0.45 * lum);
          R += WARM[0] * k; G += WARM[1] * k; B += WARM[2] * k * 0.8;
        }
      }
      for (const L of [...cfg.lamps, ...cfg.glows]) {
        const dx = (x - L.x) / L.r, dy = (y - L.y - L.r * 0.25) / (L.r * 1.5);
        const f = Math.exp(-(dx * dx + dy * dy) * 2.2) * L.i;
        if (f > 0.002) { R += WARM[0] * f * 0.75; G += WARM[1] * f * 0.75; B += WARM[2] * f * 0.6; }
        const core = Math.exp(-(((x - L.x) ** 2 + (y - L.y) ** 2) / (L.r * 0.09) ** 2)) * L.i;
        if (core > 0.01) { R += 255 * core; G += 236 * core; B += 200 * core; }
      }
      for (const [lx, ly] of cfg.red) {
        const f = Math.exp(-(((x - lx) ** 2 + (y - ly) ** 2) / 49)) * 0.9;
        if (f > 0.01) { R += 255 * f; G += 40 * f; B += 30 * f; }
      }
      out[i] = Math.min(255, Math.round(R)); out[i + 1] = Math.min(255, Math.round(G)); out[i + 2] = Math.min(255, Math.round(B));
    }
    return sharp(out, { raw: info });
  }

  for (const name of ['dock', 'house']) {
    const src = path.join(srcDir, `${name}.png`);
    const m = await sharp(src).metadata();
    const night = await (await nightOf(src, NIGHT_LIGHTS[name])).png().toBuffer();
    for (const w of [m.width, 960, 640]) {
      const q = w === m.width ? 80 : 76;
      await sharp(src).resize({ width: w }).webp({ quality: q }).toFile(path.join(dir, `${name}-${w}.webp`));
      await sharp(night).resize({ width: w }).webp({ quality: q }).toFile(path.join(dir, `${name}-night-${w}.webp`));
    }
    meta[name] = { width: m.width, height: m.height, sizes: [m.width, 960, 640] };
    console.log(`${name} plate ${m.width}x${m.height} -> ${meta[name].sizes.join('/')}w, day + night`);
  }

  // White subjects on a white studio ground (the van, the recipient): flood-fill the
  // ground from the image border so it stops at the subject's outline, then soften
  // the edge band. Colour-to-alpha would make a white van transparent.
  async function floodCutout(file, outName, width) {
    const { data, info } = await sharp(path.join(srcDir, file)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    const near = i => 765 - (data[i] + data[i + 1] + data[i + 2]); // distance below pure white
    const bgMask = new Uint8Array(W * H), stack = [];
    for (let x = 0; x < W; x++) stack.push(x, 0, x, H - 1);
    for (let y = 0; y < H; y++) stack.push(0, y, W - 1, y);
    while (stack.length) {
      const y = stack.pop(), x = stack.pop();
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      const k = y * W + x;
      if (bgMask[k] || near(k * 3) > 14) continue;
      bgMask[k] = 1;
      stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
    }
    const rgba = Buffer.alloc(W * H * 4);
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = y * W + x;
      let a = bgMask[k] ? 0 : 1;
      if (a) { // one-pixel feather where the subject meets the ground
        let n = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && bgMask[yy * W + xx]) n++; }
        if (n) a = Math.max(0.35, Math.min(1, near(k * 3) / 60));
      }
      for (let c = 0; c < 3; c++) rgba[k * 4 + c] = data[k * 3 + c];
      rgba[k * 4 + 3] = Math.round(a * 255);
      if (a > 0.5) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const box = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
    await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(box).resize({ width }).webp({ quality: 86, alphaQuality: 95 }).toFile(path.join(dir, outName));
    const h = Math.round(width * box.height / box.width);
    console.log(`${outName}: ${box.width}x${box.height} -> ${width}x${h}`);
    return { width, height: h };
  }
  // Asphalt for the route: fine grey grain with sparse light and dark aggregate,
  // seeded so builds are identical. Wraps seamlessly (noise is per pixel).
  {
    const N = 256, buf = Buffer.alloc(N * N * 3);
    let seed = 1337; const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    for (let k = 0; k < N * N; k++) {
      let v = 74 + (rnd() - 0.5) * 22;
      const r = rnd();
      if (r < 0.035) v += 38 + rnd() * 30; else if (r < 0.07) v -= 26;
      buf[k * 3] = Math.max(0, Math.min(255, v - 1)); buf[k * 3 + 1] = Math.max(0, Math.min(255, v)); buf[k * 3 + 2] = Math.max(0, Math.min(255, v + 2));
    }
    await sharp(buf, { raw: { width: N, height: N, channels: 3 } }).blur(0.45).webp({ quality: 80 }).toFile(path.join(dir, 'asphalt.webp'));
    console.log('asphalt tile 256');
  }
  meta.van = await floodCutout('van-top.png', 'van-top.webp', 520);
  meta.recipient = await floodCutout('recipient.png', 'recipient.webp', 220);

  // Delivered packages: cut out of their white studio ground, trimmed.
  {
    const { data, info } = await sharp(path.join(srcDir, 'packages.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const n = info.width * info.height, rgba = Buffer.alloc(n * 4);
    let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0;
    for (let k = 0; k < n; k++) {
      const r = data[k * 3], g = data[k * 3 + 1], b = data[k * 3 + 2];
      let a = Math.max(255 - r, 255 - g, 255 - b) / 255;
      a = a < 0.05 ? 0 : Math.min(1, (a - 0.05) / 0.12);
      for (let c = 0; c < 3; c++) rgba[k * 4 + c] = a > 0 ? Math.max(0, Math.min(255, Math.round((data[k * 3 + c] - (1 - a) * 255) / a))) : 0;
      rgba[k * 4 + 3] = Math.round(a * 255);
      if (a > 0.3) { const x = k % info.width, y = (k / info.width) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const box = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
    await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).extract(box).resize({ width: 360 }).webp({ quality: 84, alphaQuality: 92 }).toFile(path.join(dir, 'packages.webp'));
    meta.packages = { width: 360, height: Math.round(360 * box.height / box.width) };
    console.log(`packages cutout ${box.width}x${box.height} -> 360w`);
  }

  // Lawn: keep only the fine grass grain (original minus a heavy blur), centred on
  // the dock photo's grass colour (about 110,115,52). Removing the low-frequency
  // mowing stripes is what lets the mirror tile repeat without a visible pattern;
  // the page adds its own broad light and shade on top.
  {
    const src = path.join(srcDir, 'lawn.png');
    const orig = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const low = await sharp(orig.data, { raw: orig.info }).blur(28).raw().toBuffer();
    const target = [116, 123, 56];
    const grain = Buffer.alloc(orig.data.length);
    for (let i = 0; i < grain.length; i++) grain[i] = Math.max(0, Math.min(255, Math.round(target[i % 3] + (orig.data[i] - low[i]) * 0.7)));
    // Seamless without mirroring (the grain is directional): blend the image over a
    // copy offset by half its size. The offset copy wraps cleanly at the tile edges;
    // a soft centre mask keeps the original where the offset copy has its seam.
    const n = orig.info.width, half = n >> 1;
    const tileBuf = Buffer.alloc(grain.length);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const ox = (x + half) % n, oy = (y + half) % n;
      const dx = Math.abs(x - half) / half, dy = Math.abs(y - half) / half;
      const w = Math.max(0, 1 - Math.max(dx, dy)) ** 0.8; // 1 at centre, 0 at edges
      for (let c = 0; c < 3; c++) {
        const i = (y * n + x) * 3 + c, j = (oy * n + ox) * 3 + c;
        tileBuf[i] = Math.round(grain[i] * w + grain[j] * (1 - w));
      }
    }
    const tile = await sharp(tileBuf, { raw: orig.info }).png().toBuffer();
    await sharp(tile).resize(1200).webp({ quality: 62 }).toFile(path.join(dir, 'lawn-1200.webp'));
    await sharp(tile).resize(720).webp({ quality: 62 }).toFile(path.join(dir, 'lawn-720.webp'));
    console.log('lawn tile 1200 / 720 (grain only, offset-blended seamless, colour-matched)');
  }

  // Trees: colour-to-alpha against the white studio ground, then split by empty columns.
  {
    const { data, info } = await sharp(path.join(srcDir, 'trees.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    const rgba = Buffer.alloc(W * H * 4);
    const colHas = new Uint8Array(W);
    for (let k = 0; k < W * H; k++) {
      const r = data[k * 3], g = data[k * 3 + 1], b = data[k * 3 + 2];
      // Distance below white, normalised; foliage is far from white, haze near edges is soft.
      let a = Math.max(255 - r, 255 - g, 255 - b) / 255;
      a = a < 0.11 ? 0 : Math.min(1, (a - 0.11) / 0.2);
      const p = k * 4;
      for (let c = 0; c < 3; c++) {
        const v = data[k * 3 + c];
        rgba[p + c] = a > 0 ? Math.max(0, Math.min(255, Math.round((v - (1 - a) * 255) / a))) : 0;
      }
      rgba[p + 3] = Math.round(a * 255);
      if (a > 0.3) colHas[k % W] = 1;
    }
    // Column coverage profile; neighbouring canopies nearly touch, so cut at
    // the emptiest column between objects rather than requiring a fully empty gap.
    const cover = new Float64Array(W);
    for (let k = 0; k < W * H; k++) cover[k % W] += rgba[k * 4 + 3] / 255;
    const isOn = x => cover[x] > 6;
    const spans = [];
    for (let x = 0, start = -1; x <= W; x++) {
      const on = x < W && isOn(x);
      if (on && start < 0) start = x;
      if (!on && start >= 0) { if (x - start > 40) spans.push([start, x]); start = -1; }
    }
    // Split any span wider than one tree at its deepest coverage valley.
    const MAXW = 360;
    for (let i = 0; i < spans.length; i++) {
      const [a0, a1] = spans[i];
      if (a1 - a0 <= MAXW) continue;
      let best = -1, bestV = Infinity;
      for (let x = a0 + 120; x < a1 - 120; x++) if (cover[x] < bestV) { bestV = cover[x]; best = x; }
      spans.splice(i, 1, [a0, best], [best + 1, a1]);
      i--;
    }
    const trees = [];
    const full = sharp(rgba, { raw: { width: W, height: H, channels: 4 } });
    for (let i = 0; i < spans.length; i++) {
      const [x0, x1] = spans[i];
      let y0 = H, y1 = 0;
      for (let y = 0; y < H; y++) for (let x = x0; x < x1; x++) if (rgba[(y * W + x) * 4 + 3] > 76) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
      // Keep only the main run of columns: drops slivers of a neighbouring tree at the cut.
      let runStart = x0, bestStart = x0, bestLen = 0;
      for (let x = x0; x <= x1; x++) {
        const on = x < x1 && cover[x] > 10;
        if (!on) { if (x - runStart > bestLen) { bestLen = x - runStart; bestStart = runStart; } runStart = x + 1; }
      }
      const cx0 = bestStart, cx1 = bestStart + bestLen;
      y0 = H; y1 = 0;
      for (let y = 0; y < H; y++) for (let x = cx0; x < cx1; x++) if (rgba[(y * W + x) * 4 + 3] > 76) { if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const box = { left: Math.max(0, cx0 - 3), top: Math.max(0, y0 - 4), width: Math.min(W, cx1 + 3) - Math.max(0, cx0 - 3), height: Math.min(H, y1 + 5) - Math.max(0, y0 - 4) };
      const file = `tree-${i + 1}.webp`;
      await full.clone().extract(box).webp({ quality: 82, alphaQuality: 90 }).toFile(path.join(dir, file));
      trees.push({ file, width: box.width, height: box.height });
    }
    meta.trees = trees;
    console.log(`trees: ${trees.map(t => `${t.file} ${t.width}x${t.height}`).join(', ')}`);
  }
  return meta;
}

// ---------------------------------------------------------------- page heroes
// Internal page heroes: day photo plus an evening grade of the same pixels.
async function pageHeroes() {
  const dir = path.join(root, 'public/assets/pages');
  fs.mkdirSync(dir, { recursive: true });
  const meta = {};
  for (const name of ['carriers', 'services']) {
    const src = path.join(root, 'assets-src/pages', `${name}.png`);
    const night = await sharp(src).removeAlpha().linear([0.36, 0.38, 0.52], [6, 9, 22]).modulate({ saturation: 0.8 }).png().toBuffer();
    for (const w of [1536, 960]) {
      await sharp(src).resize({ width: w }).webp({ quality: 78 }).toFile(path.join(dir, `${name}-${w}.webp`));
      await sharp(night).resize({ width: w }).webp({ quality: 76 }).toFile(path.join(dir, `${name}-night-${w}.webp`));
    }
    meta[name] = { width: 1536, height: 864 };
  }
  console.log('page heroes: carriers, services (day + night)');
  return meta;
}

// ---------------------------------------------------------------- QR codes
async function qr() {
  const targets = { 'qr-app-store': APP_STORE_URL, 'qr-google-play': GOOGLE_PLAY_URL };
  for (const [name, url] of Object.entries(targets)) {
    const opts = { errorCorrectionLevel: 'M', margin: 4, color: { dark: '#000000', light: '#ffffff' } }; // standard 4-module quiet zone, maximum contrast
    const svg = await QRCode.toString(url, { ...opts, type: 'svg' });
    fs.writeFileSync(path.join(out, `${name}.svg`), svg);
    // Decode check: rasterise the exact SVG we ship and read it back.
    const { data, info } = await sharp(Buffer.from(svg), { density: 300 }).resize(400).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const decoded = jsQR(new Uint8ClampedArray(data), info.width, info.height);
    if (!decoded || decoded.data !== url) throw new Error(`QR ${name} decoded to ${decoded?.data} instead of ${url}`);
    console.log(`${name}  decodes to ${decoded.data}`);
  }
}

const dims = { logo: await logo(), ...(await phones()), scenery: await scenery(), pages: await pageHeroes() };
await qr();
fs.writeFileSync(path.join(root, 'src/home/asset-dims.json'), JSON.stringify(dims, null, 2) + '\n');
