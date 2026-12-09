// Web-sized copies of the original site's equipment photos and founder portrait for the
// homepage (public/assets/home/equipment/, public/assets/home/founder.webp).
// Run: node scripts/build-home-content-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const src = f => path.join(root, 'public/assets', f);
const out = path.join(root, 'public/assets/home/equipment');
fs.mkdirSync(out, { recursive: true });
const EQUIPMENT = {
  'van-low-roof': 'Cargo_van.jpg',
  'van-high-roof': 'Ford Cargo van.jpg',
  'van-extended': 'Full size Van.jpg',
  'truck-small': '16_footer.jpg',
  'truck-medium': 'Inside the Dock.jpg',
  'truck-large': '26 on the road.jpg',
};
for (const [name, file] of Object.entries(EQUIPMENT)) {
  for (const w of [480, 760]) {
    await sharp(src(file)).resize(w, Math.round(w * 0.66), { fit: 'cover', position: 'attention' }).webp({ quality: 80 }).toFile(path.join(out, `${name}-${w}.webp`));
  }
}
await sharp(src('Founder.jpg')).resize(560, 640, { fit: 'cover', position: 'attention' }).webp({ quality: 82 }).toFile(path.join(root, 'public/assets/home/founder.webp'));
console.log('done');
