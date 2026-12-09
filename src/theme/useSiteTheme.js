import { createContext, useContext, useEffect, useState } from 'react';
import { applyTheme } from './chicagoTheme.js';

export const ThemeContext = createContext('day');
export const useTheme = () => useContext(ThemeContext);

/** Keeps <html data-theme> in step with Chicago daylight; only toggles an attribute,
 *  so scroll position, animation state, form values and focus are untouched. */
export function useSiteTheme() {
  const [theme, setTheme] = useState('day');
  useEffect(() => {
    const refresh = () => setTheme(applyTheme());
    refresh();
    const id = setInterval(refresh, 60 * 1000);
    const onVisible = () => { if (document.visibilityState === 'visible') refresh(); };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', refresh);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVisible); window.removeEventListener('focus', refresh); };
  }, []);
  return theme;
}
