import { useEffect, useRef, useState } from 'react';

const SLIDES = [
  {
    title: 'Cargo Van — Low Roof',
    image: '/assets/Cargo_van.jpg',
    category: 'Van',
    dimensions: 'Cargo floor length 126.0 in (~ 2.5 standard pallets)',
    payload: '~2,600 lbs total payload',
  },
  {
    title: 'Cargo Van — High Roof',
    image: '/assets/Ford Cargo van.jpg',
    category: 'Van',
    dimensions: 'Cargo floor length 144.0 in (3 standard pallets)',
    payload: '~4,000 lbs total payload',
  },
  {
    title: 'Extended-size Sprinter Vans',
    image: '/assets/Full size Van.jpg',
    category: 'Van',
    dimensions: 'Cargo floor length 170.0 in (4 standard pallets)',
    payload: '~4,500 lbs payload',
  },
  {
    title: 'Straight Truck — Small (12–16 ft)',
    image: '/assets/16_footer.jpg',
    category: 'Straight Truck',
    dimensions: '6-8 standard pallets',
    payload: '~5,000 lbs payload',
  },
  {
    title: 'Straight Truck — Medium (17–20 ft)',
    image: '/assets/Inside the Dock.jpg',
    category: 'Straight Truck',
    dimensions: '8–10 standard pallets',
    payload: '~7,000 lbs payload',
  },
  {
    title: 'Straight Truck — Large (20–26 ft)',
    image: '/assets/26 on the road.jpg',
    category: 'Straight Truck',
    dimensions: '10–14 standard pallets',
    payload: 'Up to ~10,000 lbs payload',
  },
];

const infoBox = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.75rem',
  padding: '0.75rem',
  borderRadius: '0.5rem',
  background: 'hsla(160, 84%, 39%, 0.06)',
  border: '1px solid hsla(160, 84%, 39%, 0.1)',
};
const infoIcon = { color: 'var(--emerald)', flexShrink: 0, marginTop: '2px' };
const infoLabel = {
  display: 'block',
  fontSize: '11px',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  color: 'var(--muted-foreground)',
  marginBottom: '4px',
};
const infoValue = { fontSize: '14px', color: 'white' };

export default function EquipmentSlider() {
  const [index, setIndex] = useState(0);
  const [shownImage, setShownImage] = useState(0);
  const [imgVisible, setImgVisible] = useState(true);
  const paused = useRef(false);
  const slide = SLIDES[index];

  const go = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  // Auto-advance every 4s unless hovered
  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  // Fade the image out, swap it, fade back in on load
  useEffect(() => {
    if (index === shownImage) return;
    setImgVisible(false);
    const t = setTimeout(() => setShownImage(index), 200);
    return () => clearTimeout(t);
  }, [index, shownImage]);

  return (
    <div
      className="slider-split-container"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="slider-split-card">
        <div className="slider-split-image-area">
          <img
            src={SLIDES[shownImage].image}
            alt={SLIDES[shownImage].title}
            className="slider-split-img"
            style={{ opacity: imgVisible ? 1 : 0 }}
            onLoad={() => setImgVisible(true)}
          />
          <button className="slider-split-arrow prev" aria-label="Previous" onClick={() => go(index - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button className="slider-split-arrow next" aria-label="Next" onClick={() => go(index + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
          <div className="slider-split-counter">
            {index + 1} / {SLIDES.length}
          </div>
        </div>

        <div className="slider-split-info">
          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '12px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: 'var(--emerald)',
                marginBottom: '0.75rem',
              }}
            >
              {slide.category}
            </span>
            <h3
              className="font-display"
              style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white', marginBottom: '1.25rem', lineHeight: 1.3 }}
            >
              {slide.title}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={infoBox}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={infoIcon}
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
                <div>
                  <span style={infoLabel}>Dimensions</span>
                  <span style={infoValue}>{slide.dimensions}</span>
                </div>
              </div>
              <div style={infoBox}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={infoIcon}
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <div>
                  <span style={infoLabel}>Payload</span>
                  <span style={infoValue}>{slide.payload}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="slider-split-progress">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                className={`slider-split-bar${i === index ? ' active' : ''}`}
                onClick={() => go(i)}
                aria-label={s.title}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
