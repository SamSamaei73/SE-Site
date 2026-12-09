// Basic consent mode. Keep the optional tag in its own same-origin document
// so withdrawal also tears down its listeners, timers and pending script load.
const TAG_ID = 'AW-18275710434';
const denied = {
  ad_storage: 'denied', ad_user_data: 'denied',
  ad_personalization: 'denied', analytics_storage: 'denied',
};
let frame;

function clearAdStorage() {
  try {
    localStorage.removeItem('_gcl_ls');
  } catch { /* Storage may be disabled. */ }
  try {
    const names = document.cookie.split(';').map(pair => pair.trim().split('=')[0])
      .filter(name => /^(_gcl_[\w-]+|FPAU|FPGCL(?:AW|GB|DC|GS))$/.test(name));
    // Google can set first-party ad cookies on the host or its parent domain.
    const labels = location.hostname.split('.');
    for (const name of names) {
      const expiry = name + '=; Max-Age=0; Path=/';
      document.cookie = expiry;
      for (let i = 0; i < labels.length - 1; i++) {
        document.cookie = expiry + '; Domain=' + labels.slice(i).join('.');
      }
    }
  } catch { /* The browser may also block cookie access. */ }
}

export function applyMeasurement(allowed) {
  if (!allowed) {
    if (frame) {
      frame.contentWindow.gtag?.('consent', 'update', denied);
      frame.remove();
      frame = undefined;
    }
    clearAdStorage();
    return;
  }
  if (frame) return;
  const host = document.createElement('iframe');
  frame = host;
  host.hidden = true;
  host.tabIndex = -1;
  host.title = 'Google Ads measurement';
  const url = new URL('/ads-measurement.html', location.origin);
  const landing = new URL(location.href);
  for (const key of ['gclid', 'dclid', 'gbraid', 'wbraid', 'gclsrc']) {
    if (landing.searchParams.has(key)) url.searchParams.set(key, landing.searchParams.get(key));
  }
  host.onload = () => {
    host.onload = null;
    if (frame !== host) return;
    const google = host.contentWindow;
    google.dataLayer = [];
    google.gtag = function () { google.dataLayer.push(arguments); };
    google.gtag('consent', 'default', denied);
    google.gtag('set', 'ads_data_redaction', true);
    google.gtag('consent', 'update', { ...denied, ad_storage: 'granted', ad_user_data: 'granted' });
    google.gtag('js', new Date());
    google.gtag('config', TAG_ID, {
      page_location: landing.href, page_referrer: document.referrer, page_title: document.title,
      allow_ad_personalization_signals: false,
    });
    const script = google.document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + TAG_ID;
    google.document.head.append(script);
  };
  host.src = url.href;
  document.body.append(host);
}
