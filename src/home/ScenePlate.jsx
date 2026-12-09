// A photographic scene plate (see assets-src/scenery/SOURCE.md).
// - Day and night images share one composition (night is graded from day), stacked
//   and cross-faded, so buildings, vehicles and route points never move.
// - Route anchors and decals are pinned in percent of the full image, inside the
//   uncropped inner box; the frame crops per breakpoint in CSS.
// - A point may carry a `m` override for phones (another approach side).
// Decorative: the parent is aria-hidden.
import { useTheme } from '../theme/useSiteTheme.js';

const SIZES = [640, 960, 1536];
const LOGO = '/assets/home/logo.webp';

function srcSetFor(name) {
  return SIZES.map(w => `/assets/home/scene/${name}-${w}.webp ${w}w`).join(', ');
}

export default function ScenePlate({ name, points = [], decals = [], children, priority = false, sizes }) {
  const theme = useTheme();
  const imgSizes = sizes || '(max-width: 759px) 210vw, min(100vw, 1536px)';
  return (
    <div className={`sx-plate sx-plate-${name}`} data-solid>
      <div className="sx-plate-inner">
        <img
          className="sx-plate-day"
          src={`/assets/home/scene/${name}-1536.webp`}
          srcSet={srcSetFor(name)}
          sizes={imgSizes}
          width="1536"
          height="864"
          alt=""
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
        />
        {/* Loaded only once night is active, then faded in over the day image. */}
        {theme === 'night' && (
          <img
            className="sx-plate-night"
            src={`/assets/home/scene/${name}-night-1536.webp`}
            srcSet={srcSetFor(`${name}-night`)}
            sizes={imgSizes}
            width="1536"
            height="864"
            alt=""
            decoding="async"
            onLoad={e => e.currentTarget.classList.add('is-ready')}
          />
        )}
        {decals.map((d, i) => (
          <img
            key={i}
            className="sx-decal"
            src={LOGO}
            alt=""
            style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, transform: `translate(-50%, -50%) ${d.t || ''}` }}
          />
        ))}
        {children}
        {points.map(p => (
          <span
            key={p.route}
            className="sx-plate-point"
            style={{ '--x': `${p.x}%`, '--y': `${p.y}%`, '--mx': `${(p.m || p).x}%`, '--my': `${(p.m || p).y}%` }}
            data-route={p.route}
            data-approach={p.approach}
            data-approach-mobile={p.m?.approach}
          />
        ))}
      </div>
    </div>
  );
}
