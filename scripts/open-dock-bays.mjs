// Targeted edit of the approved dock photo: raise the two shutters behind the vans
// at bays 4 and 5. Only shutter pixels change: for each column, from the door header
// down to where the van roof begins (the roof is much brighter than the shaded
// shutter). Those pixels are replaced with the interior of the already-open bay 2,
// scaled to each doorway, so the vans read as backed into open bays.
//   node scripts/open-dock-bays.mjs   (assets-src/scenery/dock-original.png -> dock.png)
import path from 'node:path';
import sharp from 'sharp';

const dir = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../assets-src/scenery');
const src = path.join(dir, 'dock-original.png');
const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const lum = i => 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];

// Interior of the open bay 2 (upper part: lit door edge, racks and cartons in depth).
const INTERIOR = { left: 248, top: 298, width: 126, height: 56 };
// Doorways to open: inner edges of the dock seals, header bottom, lowest possible roof line.
const BAYS = [
  { x0: 629, x1: 731, y0: 258, y1: 346 },
  { x0: 796, x1: 888, y0: 245, y1: 302 },
];
// Measured: seal header ~40, shaded shutter ~75-118, van roof 150-190, shadow gap < 25.

const out = Buffer.from(data);
for (const b of BAYS) {
  const w = b.x1 - b.x0, h = b.y1 - b.y0;
  const tex = await sharp(src).extract(INTERIOR).resize(w, h, { fit: 'cover', position: 'top' }).removeAlpha().raw().toBuffer();
  let changed = 0;
  for (let x = b.x0; x < b.x1; x++) {
    // Shutter starts below the dark seal header...
    let start = b.y0;
    while (start < b.y1 && lum((start * W + x) * 3) < 60) start++;
    // ...and ends at the van roof (two bright samples) or the dark gap beside the van.
    let cut = start;
    while (cut < b.y1) {
      const v = lum((cut * W + x) * 3), next = lum(((cut + 1) * W + x) * 3);
      if ((v > 140 && next > 140) || v < 25) break;
      cut++;
    }
    for (let y = start; y < cut; y++) {
      const i = (y * W + x) * 3, t = ((y - b.y0) * w + (x - b.x0)) * 3;
      const edge = y === cut - 1 ? 0.5 : 1; // soften the roof line by one pixel
      for (let c = 0; c < 3; c++) out[i + c] = Math.round(tex[t + c] * edge + data[i + c] * (1 - edge));
      changed++;
    }
  }
  console.log(`bay at x ${b.x0}-${b.x1}: ${changed} shutter pixels replaced`);
}
await sharp(out, { raw: info }).png().toFile(path.join(dir, 'dock.png'));
console.log('wrote assets-src/scenery/dock.png');
