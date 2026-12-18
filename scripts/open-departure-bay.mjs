// Departure bay plate: the warehouse photo with the departing van's bay emptied
// (dock-vacated-day.webp patch at 596, 211) and its shutter fully raised.
// The vacated patch left the roll-up door half down with an arched lower edge, so
// the departing van read as wedged under a closed door. Per column, only shutter
// pixels change: from below the dark seal header down to where the dark interior
// begins. They become the lit interior of the open bay 2, faded into this bay's floor.
//   node scripts/open-departure-bay.mjs   (-> public/assets/home/scene/dock-departure-{1536,960,640}.webp)
import path from 'node:path';
import sharp from 'sharp';
import { parkedVan } from './parked-van.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const scene = path.join(root, 'public/assets/home/scene');
const { data, info } = await sharp(path.join(root, 'assets-src/scenery/dock-original.png'))
  .composite([{ input: path.join(scene, 'dock-vacated-day.webp'), left: 596, top: 211 }])
  .removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const at = (x, y) => (y * W + x) * 3;
const lum = (x, y) => { const i = at(x, y); return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]; };

// Doorway between the seal sides (the lighter strip from x 724 is the right door track).
const X0 = 630, X1 = 724, HEADER = 256, LOWEST = 312;
// Measured: seal header ~40, shutter 75-120, interior below the shutter edge < 55.
const BRIGHT = 60, DARK = 58;

const spans = [];
for (let x = X0; x < X1; x++) {
  let start = HEADER;
  while (start < LOWEST && lum(x, start) < BRIGHT) start++;
  let end = start;
  while (end < LOWEST && lum(x, end) >= DARK) end++;
  spans.push({ x, start, end });
}
const top = Math.min(...spans.map(s => s.start));
// Lit interior of the open bay 2 (door edge, racks and cartons in depth), the same
// texture open-dock-bays.mjs puts behind bays 4 and 5. It fills the raised door's
// area and fades into this bay's own floor below, so the doorway reads as a lit,
// open bay above the departing van's roof instead of a dark panel.
const INTERIOR = { left: 248, top: 298, width: 126, height: 56 };
const FILL = 56, FADE = 14; // rows from the top of the doorway; last FADE rows blend out
const tex = await sharp(path.join(root, 'assets-src/scenery/dock-original.png'))
  .extract(INTERIOR).resize(X1 - X0, FILL, { fit: 'cover', position: 'top' }).removeAlpha().raw().toBuffer();

const out = Buffer.from(data);
let changed = 0;
spans.forEach(({ x, start, end }) => {
  // Below the old shutter edge, keep at least FADE rows of blend into the interior.
  const last = Math.max(top + FILL, end + FADE);
  for (let y = start; y < last; y++) {
    const row = Math.min(FILL - 1, y - top);
    const t = ((row * (X1 - X0)) + (x - X0)) * 3;
    const blend = y < end ? 1 : Math.min(1, (last - y) / FADE);
    const p = at(x, y);
    for (let k = 0; k < 3; k++) out[p + k] = Math.round(tex[t + k] * blend + data[p + k] * (1 - blend));
    changed++;
  }
});
console.log(`departure bay x ${X0}-${X1}: ${changed} shutter pixels replaced (rows ${top}-${Math.max(...spans.map(s => s.end))})`);

// Bay 4 (the neighbouring dock): the photo's van there faces the building, nose
// into a half-lowered shutter, which read as a van driven into a closed door. The
// vacated, opened bay 3 above replaces it, copied at bay 4's position and scale, and
// the same branded van cutout the homepage drives out is parked there facing out:
// rear inside the open bay, front on the apron, its rear behind bay 4's left post.
const raised = await sharp(out, { raw: info }).png().toBuffer();
const S = 0.93;                                  // bay 4 frame 132 px wide vs bay 3's 142
const map = (x, y) => [787 + (x - 609) * S, 217 + (y - 232) * S]; // bay 3 frame corner -> bay 4's
const SRC = { left: 590, top: 224, width: 189, height: 237 };
const [px, py] = map(SRC.left, SRC.top).map(Math.round);
const pw = Math.round(SRC.width * S), ph = Math.round(SRC.height * S);
const F = 7; // feathered edge, px
const feather = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><rect x="${F}" y="${F}" width="${pw - 2 * F}" height="${ph - 2 * F}" fill="#fff"/></svg>`);
const bay = await sharp(raised).extract(SRC).resize(pw, ph).ensureAlpha()
  .composite([{ input: await sharp(feather).blur(F / 2).png().toBuffer(), blend: 'dest-in' }]).png().toBuffer();

const opened = await sharp(raised).composite([{ input: bay, left: px, top: py }]).png().toBuffer();
const full = await sharp(opened).composite(await parkedVan(opened, map, S)).png().toBuffer();
// Lossless plate for the Shipper page (scripts/build-shipper-hero.mjs).
await sharp(full).toFile(path.join(root, 'assets-src/scenery/dock-departure.png'));
console.log(`bay 4: open bay at ${px},${py} with the van parked facing out`);

const plate = sharp(full);
for (const w of [1536, 960, 640]) {
  await plate.clone().resize(w).webp({ quality: 86 }).toFile(path.join(scene, `dock-departure-${w}.webp`));
  console.log(`wrote public/assets/home/scene/dock-departure-${w}.webp`);
}
