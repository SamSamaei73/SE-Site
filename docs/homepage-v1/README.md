# Homepage redesign, first version (2026-12-08)

Built from the approved reference (`~/Downloads/4eb14539-…png`): centered hero, a green road through the page, a van that follows it on scroll, the quote card as the first content section, and the app section at the end. Screenshots are in `screenshots/`.

## Run it

```bash
export PATH="$HOME/.local/node/bin:$PATH"
npm run dev        # http://localhost:5173  (development)
npm run build      # dist/ with the homepage prerendered to static HTML
npm run preview    # http://localhost:4173  (the production build)
npm run assets:home  # rebuild logo cutout, app screenshots, QR codes (decode-checked)
```

## Where things live

| File | What it does |
| --- | --- |
| `src/pages/Home.jsx` | Page content and journey stages |
| `src/home/geometry.js` | One route shared by road and van; scroll-to-distance lookup |
| `src/home/SceneLayers.jsx` | Measures checkpoints, draws road/trees/pins, drives the van |
| `src/home/scene.jsx` | Decorative SVG: van (top view), warehouses, lot, trees, pins |
| `src/home/QuoteCard.jsx` | Three-step quote flow and handoff |
| `src/home/links.js` | Every outbound URL, plus the optional draft endpoint |
| `src/home/home.css` | Homepage styles, scoped under `.sx` |
| `scripts/build-home-assets.mjs` | Logo cutout, WebP screenshots, QR codes |
| `scripts/prerender.mjs` | Writes the prerendered `dist/index.html` and the SPA shell `dist/app.html` |

## Motion

- The road is a chain of curves through points measured from the real page: the van's parking spot at the dock, the quote card, each stage card, and the delivery warehouse. It is rebuilt whenever any of them resizes (viewport, fonts, images), so it never disconnects.
- Every curve leaves and enters its checkpoint vertically, so the road only ever runs downward. Scroll position therefore maps one-to-one to distance along the road: the van sits where the road crosses 58% down the screen.
- The van eases toward that point with a speed limit (about 110 px a frame), so a fast flick or an in-page link becomes a quick drive, never a jump. Scrolling back reverses along the same road; the van backs up rather than turning around.
- It is drawn from above, with the original logo on the roof turned a quarter. Because the road always heads down, the logo is upright or on its side, never upside down or mirrored.
- Scrolling never re-renders React: the van moves by writing a transform. The quote form cannot remount or lose focus because of it.
- `prefers-reduced-motion`: the van stays parked at the dock and every piece of content is visible.
- All decorative layers are `aria-hidden` with `pointer-events: none`, below the content.

## Quote flow

1. Route: pickup city or ZIP, delivery city or ZIP, pickup date, equipment (or "Not sure, help me choose").
2. Load: weight (required, over 10,000 lb routes to the Contact page), pieces and handling notes (optional).
3. Account: a summary, then **Create shipper account** (`smartexpedite.app/auth/shipper-register`) or **Sign in** (`/auth/login`).

Values are kept in `sessionStorage` for this browser only and restored on reload. The card says plainly that nothing has been sent. It shows "Draft saved, reference …" **only** when `VITE_QUOTE_DRAFT_ENDPOINT` is configured and that endpoint returns a `reference`; the request carries an `Idempotency-Key` derived from the details, and the button is disabled while saving.

## Verification (production build, localhost:4173)

45/45 targeted browser checks passed: van on the road in every frame for slow, reverse, fast-jump and mobile scrolling; no direction flips; heading always 0–180°; max 111 px per frame on jumps; road continuous after resizing to 1280/1024/820/1440; layers inert; quote validation, focus, retention across scroll/resize/reload; honest step 3; handoff, web app and store links; both QR codes decoded from the rendered page; keyboard order; reduced motion; no overflow at 320–1920; tap targets on mobile; no console or hydration errors. Impeccable detector: 0 findings. taste-skill copy-lint: 0 FAIL, 0 WARN.

## Photographic scenery (2026-12-08)

Replaced the drawn SVG warehouses, apron, pallet, parking lot and circular trees, and the flat pale-green ground.

| Layer | Files | Source |
| --- | --- | --- |
| Start: dock, open bay with cartons, worker with pallet jack, empty apron | `public/assets/home/scene/dock-{1536,960,640}.webp` | Figma AI (gpt-image-2.5-flare), original 1536×864 |
| Delivery: receiving warehouse, open bay, apron, landscaping | `arrival-{1536,960,640}.webp` | Figma AI, original 1536×864 |
| Six tree/shrub cutouts | `tree-1…6.webp` | Figma AI sheet 1536×864, cut out by the asset script |
| Ground | `lawn-1200.webp`, `lawn-720.webp` | Figma AI 1024×1024 lawn: grain kept, colour-matched to the dock photo's grass, offset-blended into a seamless tile |

Originals and the shared prompt brief are in `assets-src/scenery/` (SOURCE.md). Nothing was upscaled.

- The plates sit inside the journey under the road. Route anchors are pinned to spots in each photo (the open bays, plus a "via" point beside the receiving building so the road never crosses its wall), so the existing route code measures them like any checkpoint.
- The van and road now scale from the dock photo's displayed width (van ≈ 9.2% of it), so the van reads at a believable size next to a dock door.
- Trees are placed by the same seeded, road-avoiding layout as before, now in clusters of photographic cutouts with a contact shadow cast away from the sun; none grow on the hero's light band.
- Phones crop the plates onto their docks (inner photo 160–210% wide) rather than shrinking the whole photograph.

## App section (2026-12-08)

- Phones: transparent cutouts of the two supplied captures (`npm run assets:home`). A flood fill from the image border removes only the backdrop connected to the outside, stopping at the phone's bright rim; the 2–3px anti-aliased band gets partial alpha. UI untouched, aspect ratios kept (680×1392, 326×660), shown at one height with a soft drop shadow. The carrier capture is low resolution (329×661 source), so it is slightly soft on retina screens; a larger capture would fix that.
- Store links, verified 2026-12-08: App Store `https://apps.apple.com/us/app/smart-expedite/id6788705754` (page title "Smart Expedite App - App Store"); Google Play `https://play.google.com/store/apps/details?id=app.smartexpedite.mobile` (page title "SmartExpedite - Apps on Google Play"; package confirmed in the app repo's `mobileapp/app.json`).
- QR codes: `qrcode` library, error correction M, 4-module quiet zone, black on white SVG, shown at 164px. Decoded three ways: jsQR on the generated SVG at build time, jsQR on the rendered page, and Apple's Vision framework on a screenshot of the section (both codes found, exact URLs). Not tested with a physical phone camera.

## Scenery limitations

- The moving van is still the drawn top-down artwork (kept by request); next to an oblique photograph it reads flatter than the scenery. A top-down photographic van cutout would fit inside the same wrapper.
- Plates are 1536px wide, so on 2x desktop screens the hero photo is about 1x sharp.
- The lawn between plates is one seamless tile with painted light and shade; at very wide screens a careful eye can find the repeat.
- Tree cutouts were generated nearer eye level than the plates' ~35° camera; they read well at their size but are not a perfect perspective match.

## Open dependencies

- **Quote draft handoff (backend):** the web app has no anonymous draft endpoint and the portal does not read a draft reference. Needed: an endpoint that stores the four route fields plus load details and returns a reference, and shipper register/sign-in that resume it (`?draft=`). Until then the details must be re-entered in the web app. Set `VITE_QUOTE_DRAFT_ENDPOINT` once it exists.
- **Master prompt and the five `source_documents`:** not on this machine. Stage copy uses only facts already on the site, in the audit handoff, or visible in the app screenshots. Fee amounts (the old "flat 8%") are deliberately left out pending Finance approval (audit ticket CLAIM-01). "Verified carriers" in the meta description repeats a live-site claim that ticket CLAIM-02 asks the owner to confirm.
- **Store availability:** the URLs come from the app's own config. The Android 1.0.2 release was still pending on 1 December; the listing URL is the same either way.
- **Shared footer:** its bottom link row does not wrap on narrow screens (fixed on the homepage only; other pages still overflow at 390 px).
