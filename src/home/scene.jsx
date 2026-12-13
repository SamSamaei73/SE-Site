// Decorative scene pieces. Everything here is aria-hidden: the meaning lives in
// the page's HTML. Light comes from the upper left, so shadows fall down-right.

const LOGO = '/assets/home/logo.webp';
const LOGO_RATIO = 316 / 480; // h / w of the trimmed original logo

/**
 * The moving van: a photographic top-down render (assets-src/scenery/van-top.png),
 * nose pointing to +x. Seen from directly above, rotating it through bends is
 * physically correct, so it never appears to roll or tumble. The original logo
 * sits on the roof, turned a quarter so it is upright or on its side for every
 * heading the route takes (0° to 180°), never upside down or mirrored.
 */
const VAN_RATIO = 192 / 520; // height / width of the cutout
export function VanTop({ width = 92 }) {
  const h = width * VAN_RATIO;
  const logoW = h * 0.62; // spans the roof's width once turned
  return (
    <div className="sx-van-photo" style={{ width, height: h }} aria-hidden="true">
      <img className="sx-van-body" src="/assets/home/scene/van-top.webp" width="520" height="192" alt="" decoding="async" />
      <img className="sx-van-logo" src={LOGO} alt="" style={{ width: logoW, left: '40%' }} />
    </div>
  );
}
