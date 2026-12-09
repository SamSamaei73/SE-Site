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
      {/* restrained headlight beams, shown only at night */}
      <svg className="sx-van-lights" viewBox="0 0 100 37" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="vanBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff3cf" stopOpacity=".5" />
            <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M97 8 L150 -2 L150 16 L97 13 Z" fill="url(#vanBeam)" />
        <path d="M97 24 L150 21 L150 39 L97 29 Z" fill="url(#vanBeam)" />
      </svg>
      <img className="sx-van-body" src="/assets/home/scene/van-top.webp" width="520" height="192" alt="" decoding="async" />
      <img className="sx-van-logo" src={LOGO} alt="" style={{ width: logoW, left: '40%' }} />
    </div>
  );
}

// The interior is below the van. The arch and wing walls are cut from the
// same photograph and paint above it, so the roof hides the van as it enters.
export function DockUnderpass({ start, road, van }) {
  const pose = {
    left: start.x, top: start.y, width: road * 2.06, height: van * .9,
    transform: `rotate(${start.angle - Math.PI / 2}rad) translate(-50%, -31%)`,
  };
  const image = '/assets/home/scene/dock-underpass.webp';
  return <>
    <img className="sx-portal-back" src={image} alt="" style={pose} />
    <img className="sx-underpass" src={image} alt="" style={pose} />
  </>;
}
