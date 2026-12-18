// Foreground door post for the departing van's bay: the open bay's left seal post,
// cut from the departure plate with everything else transparent. Layered above the
// van cutout, it puts the van's rear behind the door frame, so the van reads as
// driving out of the open bay instead of being pasted in front of the wall. (The
// van's roof stays below the header, so the header needs no overlay.)
//   node scripts/departure-bay-frame.mjs   (-> public/assets/home/scene/dock-departure-frame.webp)
// Run after scripts/open-departure-bay.mjs. Coordinates are on the 1536 x 864 plate.
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const scene = path.join(root, 'public/assets/home/scene');

// Crop box; keep in step with .sx-yard-frame in src/pages/HomeHero.css.
const BOX = { left: 596, top: 262, width: 36, height: 150 };
// Measured on the plate: the post's inner edge runs straight down at x 630.5 from
// the header (bottom edge y 267.5) to the floor threshold at y 410.
const POST_EDGE = 630.5, HEADER_BOTTOM = 267.5, FLOOR = 410;

const { data, info } = await sharp(path.join(scene, 'dock-departure-1536.webp'))
  .extract(BOX).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 4);
function skyFade(f) {
  if (f < .04) return 0;
  if (f < .19) return .3 * (f - .04) / .15;
  if (f < .35) return .3 + .7 * (f - .19) / .16;
  return 1;
}
const cover = (edge, v) => Math.max(0, Math.min(1, edge - v + .5)); // 1 px antialiased edge
for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const px = BOX.left + x + .5, py = BOX.top + y + .5;
    const post = py <= FLOOR ? cover(POST_EDGE, px) : 0;
    // Same sky fade as the plate (.sx-plate-inner mask in HomeHero.css), so the
    // post matches the photo pixels beneath it.
    const alpha = Math.max(post, cover(HEADER_BOTTOM, py) * (px <= POST_EDGE + 4 ? 1 : 0)) * skyFade(py / 864);
    const i = (y * info.width + x) * 3, o = (y * info.width + x) * 4;
    out[o] = data[i]; out[o + 1] = data[i + 1]; out[o + 2] = data[i + 2];
    out[o + 3] = Math.round(alpha * 255);
  }
}
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(scene, 'dock-departure-frame.webp'));
console.log('dock-departure-frame.webp', BOX);
