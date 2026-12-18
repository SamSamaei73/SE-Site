// The branded van cutout (van-departure-front.webp) parked facing out of an open
// bay, as compositing layers over a 1536 x 864 warehouse plate: a slight drop
// shadow, the van, then the bay's left seal post in front of the van's rear, so the
// rear sits inside the doorway and the front stands on the apron.
// Measured at bay 3 (the departing van's bay): van centre (691, 357), 169 px tall;
// left post x < 630.5, from the header's lower edge (267.5) to the floor.
// `map` moves bay-3 coordinates to the target bay and `S` scales sizes to it.
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const VAN = path.join(root, 'public/assets/home/scene/van-departure-front.webp');

export async function parkedVan(plate, map = (x, y) => [x, y], S = 1) {
  const vanH = Math.round(169 * S);
  const van = await sharp(VAN).resize({ height: vanH }).png().toBuffer();
  const { width: vanW } = await sharp(van).metadata();
  const [vx, vy] = map(691, 357);
  const left = Math.round(vx - vanW / 2), top = Math.round(vy - vanH / 2);

  // The same slight drop shadow the homepage's live van layer uses (sun upper left).
  const alpha = await sharp(van).ensureAlpha().extractChannel('alpha').toColourspace('b-w').linear(0.4, 0).blur(2).toBuffer();
  const drop = await sharp({ create: { width: vanW, height: vanH, channels: 3, background: '#161713' } }).joinChannel(alpha).png().toBuffer();

  const POST = { left: 596, top: 262, width: 36, height: 150 };
  const [qx, qy] = map(POST.left, POST.top).map(Math.round);
  const box = { left: Math.round(qx), top: Math.round(qy), width: Math.round(POST.width * S), height: Math.round(POST.height * S) };
  const src = await sharp(plate).extract(box).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const [edge, header] = map(630.5, 267.5);
  for (let y = 0; y < box.height; y++) for (let x = 0; x < box.width; x++) {
    const gx = box.left + x + 0.5, gyy = box.top + y + 0.5;
    const a = Math.max(0, Math.min(1, edge - gx + 0.5)) * Math.max(0, Math.min(1, gyy - header + 0.5));
    src.data[(y * box.width + x) * 4 + 3] = Math.round(255 * a);
  }
  const post = await sharp(src.data, { raw: src.info }).png().toBuffer();

  return [
    { input: drop, left: left + 2, top: top + 3 },
    { input: van, left, top },
    { input: post, left: box.left, top: box.top },
  ];
}

// Where parkedVan() puts the van cutout on the plate (for overlays drawn to match).
export async function parkedVanBox(map = (x, y) => [x, y], S = 1) {
  const height = Math.round(169 * S);
  const { width: w0, height: h0 } = await sharp(VAN).metadata();
  const width = Math.round(w0 * height / h0);
  const [vx, vy] = map(691, 357);
  return { left: Math.round(vx - width / 2), top: Math.round(vy - height / 2), width, height };
}
