import dims from './asset-dims.json';
import { APP_STORE_URL, GOOGLE_PLAY_URL, WEB_APP_URL } from './links.js';

function AppleMark() {
  return (
    <svg width="26" height="30" viewBox="0 0 384 512" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}
function PlayMark() {
  return (
    <svg width="26" height="28" viewBox="0 0 26 28" aria-hidden="true" focusable="false">
      <path d="M1.2.6 14.3 14 1.2 27.4A2 2 0 0 1 .5 25.9V2.1A2 2 0 0 1 1.2.6Z" fill="#34A853" />
      <path d="M18.6 9.7 14.3 14 1.2.6c.4-.3 1-.4 1.6-.1l15.8 9.2Z" fill="#FBBC04" />
      <path d="m18.6 18.3-15.8 9.2c-.6.3-1.2.2-1.6-.1L14.3 14l4.3 4.3Z" fill="#EA4335" />
      <path d="m24.6 12.2-6 3.5-4.3-1.7 4.3-4.3 6 3.5a1.6 1.6 0 0 1 0 3Z" fill="#4285F4" />
    </svg>
  );
}

export default function AppShowcase() {
  const shipper = dims['app-shipper'], carrier = dims['app-carrier'];
  return (
    <section className="sx-apps" id="apps" aria-labelledby="apps-title">
      <div className="sx-wrap">
        <h2 id="apps-title" className="sx-h2 sx-center">Get the Full Experience in Our Apps</h2>
        <p className="sx-lede sx-center">Post and follow shipments as a shipper, or manage vehicles and loads as a carrier. Same account on the web, iPhone and Android.</p>
        <div className="sx-apps-grid">
          <figure className="sx-phone">
            <img src="/assets/home/app-shipper.webp" alt="Smart Expedite app for shippers: home screen with Create Shipment, Track Shipment and an active load awaiting delivery review" width={shipper.width} height={shipper.height} loading="lazy" decoding="async" />
            <figcaption><strong>For shippers</strong> Create and track shipments</figcaption>
          </figure>
          <figure className="sx-phone">
            <img src="/assets/home/app-carrier.webp" alt="Smart Expedite app for carriers: My Vehicles screen listing four approved vans" width={carrier.width} height={carrier.height} loading="lazy" decoding="async" />
            <figcaption><strong>For carriers</strong> Manage vehicles and loads</figcaption>
          </figure>
          <div className="sx-stores">
            <div className="sx-store-pair">
              <a className="sx-store" href={APP_STORE_URL} rel="noopener">
                <AppleMark />
                <span><small>Download on the</small>App Store</span>
              </a>
              <figure className="sx-qr">
                <img src="/assets/home/qr-app-store.svg" alt="QR code linking to Smart Expedite on the App Store" width="164" height="164" loading="lazy" />
                <figcaption>App Store, iPhone</figcaption>
              </figure>
            </div>
            <div className="sx-store-pair">
              <a className="sx-store" href={GOOGLE_PLAY_URL} rel="noopener">
                <PlayMark />
                <span><small>Get it on</small>Google Play</span>
              </a>
              <figure className="sx-qr">
                <img src="/assets/home/qr-google-play.svg" alt="QR code linking to Smart Expedite on Google Play" width="164" height="164" loading="lazy" />
                <figcaption>Google Play, Android</figcaption>
              </figure>
            </div>
            <a className="sx-text-link" href={WEB_APP_URL}>Or open the web app</a>
          </div>
        </div>
      </div>
    </section>
  );
}
