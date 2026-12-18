// Seasonal theme switch: the only file to change to turn a season on or off.
// Christmas runs from 1 December to 6 January by itself. To end it early, set
// enabled: false (or build with VITE_SEASON=off); to preview it out of season,
// build with VITE_SEASON=christmas. Removing the season entirely means deleting
// src/seasonal/, public/assets/seasonal/ and the <SeasonLayer /> line in App.jsx.
export const CHRISTMAS = { enabled: true, from: [12, 1], until: [1, 6] };

export function activeSeason(now = new Date()) {
  const forced = import.meta.env.VITE_SEASON;
  if (forced === 'off') return null;
  if (forced === 'christmas') return 'christmas';
  if (!CHRISTMAS.enabled) return null;
  const md = (now.getMonth() + 1) * 100 + now.getDate();
  const [fm, fd] = CHRISTMAS.from, [um, ud] = CHRISTMAS.until;
  return md >= fm * 100 + fd || md <= um * 100 + ud ? 'christmas' : null;
}
