// Builds the floating glass header's three images into public/assets/header/:
//   logo.webp   the original logo (public/assets/Logo.jpg) with its light backdrop removed
//               by colour-to-alpha; shape, lettering and colours are the original pixels.
//   van.webp    white cargo van render, nose pointing left (assets-src/scenery/header-van.png),
//               with the original logo applied to its side panel (not mirrored)
//   pallet.webp boxes on a pallet render (assets-src/scenery/header-pallet.png)
// The renders keep their own soft contact shadow, converted to transparent black.
// Run: node scripts/build-header-assets.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'public/assets/header');
fs.mkdirSync(out, { recursive: true });
const dims = {};

// ---------------------------------------------------------------- logo
{
  const { data, info } = await sharp(path.join(root, 'public/assets/Logo.jpg')).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const BG = 238; // measured backdrop: 230-245
  const rgba = Buffer.alloc(W * H * 4);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let k = 0; k < W * H; k++) {
    const c = [data[k * 3], data[k * 3 + 1], data[k * 3 + 2]];
    const raw = Math.max(...c.map(v => (255 - v) / 255));
    const a = Math.min(1, Math.max(0, (raw - 0.17) / (0.8 - 0.17)));
    for (let i = 0; i < 3; i++) rgba[k * 4 + i] = a ? Math.round(Math.min(255, Math.max(0, (c[i] - BG * (1 - a)) / a))) : 0;
    rgba[k * 4 + 3] = Math.round(a * 255);
    if (a > 0.3) { const x = k % W, y = (k / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const pad = 6;
  const box = { left: x0 - pad, top: y0 - pad, width: x1 - x0 + 1 + pad * 2, height: y1 - y0 + 1 + pad * 2 };
  const img = sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(box).resize({ width: 300 });
  await img.clone().webp({ quality: 94, alphaQuality: 100 }).toFile(path.join(out, 'logo.webp'));
  await img.clone().png({ compressionLevel: 9 }).toFile(path.join(out, 'logo.png'));
  dims.logo = { width: 300, height: Math.round(300 * box.height / box.width) };
}

// ---------------------------------------------------------------- renders
// Pass 1: flood the pure white backdrop from the border. Pass 2: below `shadowFrom`
// (fraction of the height), keep flooding through neutral grey pixels (the render's
// contact shadow) and turn them into black at an alpha that matches their darkness.
async function cutout(file, outName, width, shadowFrom, decal) {
  let src = sharp(path.join(root, 'assets-src/scenery', file));
  if (decal) { // the original logo applied to the side panel, multiplied over the paint's shading
    const logo = await sharp(path.join(out, 'logo.png')).resize({ width: decal.width }).png().toBuffer();
    src = sharp(await src.composite([{ input: logo, left: decal.left, top: decal.top, blend: 'multiply' }]).png().toBuffer());
  }
  const { data, info } = await src.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const lum = k => (data[k * 3] + data[k * 3 + 1] + data[k * 3 + 2]) / 3;
  const sat = k => Math.max(data[k * 3], data[k * 3 + 1], data[k * 3 + 2]) - Math.min(data[k * 3], data[k * 3 + 1], data[k * 3 + 2]);
  const yCut = Math.round(H * shadowFrom);
  const mask = new Uint8Array(W * H); // 1 backdrop, 2 shadow
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, 0, x, H - 1);
  for (let y = 0; y < H; y++) stack.push(0, y, W - 1, y);
  while (stack.length) {
    const y = stack.pop(), x = stack.pop();
    if (x < 0 || y < 0 || x >= W || y >= H) continue;
    const k = y * W + x;
    if (mask[k]) continue;
    const L = lum(k);
    if (L >= 249) mask[k] = 1;
    else if (y >= yCut && sat(k) <= 14 && L >= 72) mask[k] = 2;
    else continue;
    stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
  }
  const rgba = Buffer.alloc(W * H * 4);
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x;
    let a;
    if (mask[k] === 1) a = 0;
    else if (mask[k] === 2) { a = Math.max(0, (250 - lum(k)) / 250) * 0.85; rgba[k * 4] = 12; rgba[k * 4 + 1] = 22; rgba[k * 4 + 2] = 16; }
    else {
      a = 1;
      let n = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H && mask[yy * W + xx] === 1) n++; }
      if (n) a = Math.max(0.4, Math.min(1, (255 - lum(k)) / 40)); // soft edge against the backdrop
      for (let c = 0; c < 3; c++) rgba[k * 4 + c] = data[k * 3 + c];
    }
    rgba[k * 4 + 3] = Math.round(a * 255);
    if (a > 0.06) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const box = { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
  await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(box).resize({ width }).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(out, outName));
  return { width, height: Math.round(width * box.height / box.width) };
}

// Side panel of the render spans x 860-1420, y 250-560 (source pixels).
dims.van = await cutout('header-van.png', 'van.webp', 360, 0.73, { left: 960, top: 300, width: 350 });
dims.pallet = await cutout('header-pallet.png', 'pallet.webp', 240, 0.7);
fs.writeFileSync(path.join(root, 'src/components/header-dims.json'), JSON.stringify(dims, null, 2) + '\n');
console.log(dims);
