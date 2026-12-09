# Site v2: active warehouse, residential delivery, shared design, Chicago day/night (2026-12-08)

Screenshots: `screenshots/` (homepage scenes day/night desktop+mobile, every internal page in day, six in night, four on mobile).

## Run

```bash
export PATH="$HOME/.local/node/bin:$PATH"
npm run build && npm run preview     # http://localhost:4173 (prerendered routes, like the static host)
npm run assets:home                  # rebuild scenery, night grades, cutouts, QR codes
```

## Review override for day/night (localhost and `npm run dev` only)

- `?theme=night` or `?theme=day` forces a theme for the current tab; `?theme=auto` returns to Chicago sunrise/sunset.
- `?now=2026-07-01T02:30:00Z` evaluates the automatic theme at another instant (combine with `?theme=auto`).
- The override is ignored on any other hostname, so it never affects production.

## Chicago day/night

`src/theme/chicagoTheme.js` uses `suncalc` with a fixed Chicago location (41.8781, −87.6298). Chicago's calendar date comes from `Intl` with `America/Chicago` (covers DST); sunrise and sunset are absolute instants, so the visitor's own time zone does not matter. The app sets `<html data-theme>`, refreshes every minute, on focus and when the tab becomes visible, and caches the next switch time so a return visit paints the right theme before React loads. Only an attribute changes, so scroll, the van, form values and focus are untouched.

Scenery night images are graded from the day pixels with warm light added at measured positions (dock wall lamps and open bay, office glass, house porch, windows and garage light, parked-van tail lights); they sit exactly over the day images. Interface colours switch through theme tokens; QR codes stay black on white and the logo sits on a light chip.

## Homepage

- Start: new dock photo with three parked white vans (two at bays, one by the lawn), original logo applied as decals on their rear doors and the side van's panel (multiply blend over each panel's shading). The animated van, route start and quote area are unchanged.
- Destination: American house photo. The route comes down beside the house and runs along the curb like a street, ending between the walkway and the driveway (from the right on desktop, from the left on phones). Delivered cartons fade in on the porch beside the door as the van arrives and stay while it is there; with reduced motion they are shown from the start.

## Internal pages

Shared header (`SiteHeader`), footer (`SiteFooter`), theme tokens (`styles.css`), components (`site.css`). The old dark colours were converted to theme variables by a codemod; teal emerald tints were mapped to the logo's green. Photographic heroes with day and night images; text-led pages use the homepage's warm band; policy pages get a 72-character reading column and a sticky "On this page" navigation built from their own headings. Every route is prerendered with its own title, description, canonical, social tags and structured data (`src/seo/routes.js`).

## Assets added this round (Figma AI, gpt-image-2.5-flare, full resolution 1536×864 or 1024×1024)

dock with parked vans, house, packages, carriers hero, services hero. Five generations were used this round (plus four earlier).

## Known limitations

- The moving van is still the drawn top-down artwork.
- Night images are a grade of the day photographs, so daytime shadow directions remain faintly visible.
- Existing marketing copy on Carriers and Services still has copy-lint FAILs (stock phrases, "No X. No Y." runs, "unrivaled", a carrier testimonial that needs verification). Left as approved business copy; flagged for review.
- The embedded rate map (`/truck-rate-map.html`) keeps its own dark styling.
- Contact form captcha only loads from the production origin (the worker's CORS), so on localhost the form shows its error path.
