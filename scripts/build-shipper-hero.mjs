// Shipper page hero plate: the homepage warehouse (assets-src/scenery/dock-departure.png,
// written by scripts/open-departure-bay.mjs) with both branded vans parked facing out of
// open bays 3 and 4, rear inside and front on the apron, plus the existing carton
// cutout (packages.webp) staged on the apron in front of the vans, as freight waiting
// to load. The vans carry the Smart Expedite logo on their side doors (the cutout's own).
// The earlier plate used the original photo, whose vans face the building with their
// noses under half-lowered shutters.
//   node scripts/build-shipper-hero.mjs   (-> public/assets/pages/shipper-dock-{960,1536}.webp)
import path from 'node:path';
import sharp from 'sharp';
import { parkedVan } from './parked-van.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const plate = path.join(root, 'assets-src/scenery/dock-departure.png');
const cartons = path.join(root, 'public/assets/home/scene/packages.webp');

// Carton stacks on the apron, bottom-centre, in front of the vans.
const STACKS = [
  { cx: 781, by: 452, w: 46 },
  { cx: 948, by: 434, w: 42, flip: true },
];

const layers = await parkedVan(plate);
for (const { cx, by, w, flip } of STACKS) {
  // Graded to the photo's soft morning light.
  let box = sharp(cartons).resize({ width: w }).modulate({ brightness: .9, saturation: .82 });
  if (flip) box = box.flop();
  const img = await box.toBuffer();
  const { height } = await sharp(img).metadata();
  // Sun from the upper left: a soft contact shadow under the stack, falling right.
  const sw = Math.round(w * 1.15), sh = Math.round(w * .34), pad = 10;
  const shadow = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${sw + pad * 2}" height="${sh + pad * 2}"><ellipse cx="${sw / 2 + pad}" cy="${sh / 2 + pad}" rx="${sw / 2}" ry="${sh / 2}" fill="#1d1f1c" fill-opacity=".4"/></svg>`))
    .blur(2.5).png().toBuffer();
  layers.push({ input: shadow, left: Math.round(cx + w * .1 - sw / 2 - pad), top: Math.round(by - w * .14 - sh / 2 - pad) });
  layers.push({ input: img, left: Math.round(cx - w / 2), top: Math.round(by - height) });
}

const composed = await sharp(plate).composite(layers).png().toBuffer();
for (const w of [960, 1536]) {
  await sharp(composed).resize({ width: w }).webp({ quality: 84 })
    .toFile(path.join(root, `public/assets/pages/shipper-dock-${w}.webp`));
}
console.log('wrote public/assets/pages/shipper-dock-{960,1536}.webp');
