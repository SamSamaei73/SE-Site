// Automatic day/night for the whole public site, based on sunrise and sunset in
// Chicago (fixed location, no geolocation, no API). suncalc returns sunrise and
// sunset as absolute instants, so comparing them with "now" is independent of the
// visitor's time zone. The only zone-sensitive step is choosing which Chicago
// calendar day we are in; that comes from Intl with America/Chicago, which also
// covers daylight saving time.
import * as SunCalcModule from 'suncalc';

// suncalc is a UMD/CommonJS module; take getTimes from whichever shape the bundler gives.
const SunCalc = SunCalcModule.getTimes ? SunCalcModule : SunCalcModule.default;

export const CHICAGO = { lat: 41.8781, lng: -87.6298, timeZone: 'America/Chicago' };
const CACHE_KEY = 'se.theme';
const OVERRIDE_KEY = 'se.theme.override';

/** Chicago's calendar date (y, m, d) at the given instant. */
export function chicagoDate(now) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: CHICAGO.timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(now).split('-').map(Number);
  return { y, m, d };
}

/** Sunrise and sunset for Chicago's current calendar day. */
export function chicagoSunTimes(now = new Date()) {
  const { y, m, d } = chicagoDate(now);
  // 18:00 UTC is noon (CST) or 1 pm (CDT) in Chicago: always inside that local day.
  const noon = new Date(Date.UTC(y, m - 1, d, 18));
  const { sunrise, sunset } = SunCalc.getTimes(noon, CHICAGO.lat, CHICAGO.lng);
  return { sunrise, sunset, date: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
}

/** 'day' between Chicago sunrise and sunset, otherwise 'night', plus when that changes. */
export function chicagoTheme(now = new Date()) {
  const { sunrise, sunset } = chicagoSunTimes(now);
  if (now < sunrise) return { theme: 'night', until: sunrise };
  if (now < sunset) return { theme: 'day', until: sunset };
  // After sunset: night until tomorrow's sunrise in Chicago.
  const tomorrow = chicagoSunTimes(new Date(sunset.getTime() + 12 * 3600e3));
  return { theme: 'night', until: tomorrow.sunrise };
}

/**
 * Review override, available only in development and on localhost:
 *   ?theme=night | ?theme=day   force a theme (kept for this tab)
 *   ?theme=auto                 back to Chicago sunrise/sunset
 *   ?now=2026-07-01T02:30:00Z   evaluate the automatic theme at another instant
 */
export function reviewOverride() {
  if (typeof window === 'undefined') return {};
  const allowed = import.meta.env.DEV || ['localhost', '127.0.0.1'].includes(window.location.hostname);
  if (!allowed) return {};
  const q = new URLSearchParams(window.location.search);
  try {
    if (q.get('theme') === 'auto') sessionStorage.removeItem(OVERRIDE_KEY);
    else if (q.get('theme') === 'day' || q.get('theme') === 'night') sessionStorage.setItem(OVERRIDE_KEY, q.get('theme'));
  } catch { /* storage unavailable */ }
  let forced = null;
  try { forced = sessionStorage.getItem(OVERRIDE_KEY); } catch { /* ignore */ }
  const nowParam = q.get('now');
  const at = nowParam && !Number.isNaN(Date.parse(nowParam)) ? new Date(nowParam) : null;
  return { forced, at };
}

/** Resolve and apply the theme to <html data-theme>. Returns the theme. */
export function applyTheme() {
  const { forced, at } = reviewOverride();
  const auto = chicagoTheme(at || new Date());
  const theme = forced || auto.theme;
  const root = document.documentElement;
  if (root.dataset.theme !== theme) root.dataset.theme = theme;
  root.style.colorScheme = theme === 'night' ? 'dark' : 'light';
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ theme: auto.theme, until: auto.until.getTime() })); } catch { /* ignore */ }
  return theme;
}
