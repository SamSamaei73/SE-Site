import { lazy, Suspense, useEffect, useState } from 'react';
import { activeSeason } from './season.js';

const Christmas = lazy(() => import('./ChristmasLayer.jsx'));

// Mounted once in the site shell. Client-only, so prerendered pages hydrate
// unchanged and the seasonal code and CSS load only while a season is active.
export default function SeasonLayer() {
  const [season, setSeason] = useState(null);
  useEffect(() => { setSeason(activeSeason()); }, []);
  if (season !== 'christmas') return null;
  return <Suspense fallback={null}><Christmas /></Suspense>;
}
