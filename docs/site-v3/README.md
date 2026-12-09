# Site v3: structure cleanup, single quote, app + AI in the opening view (2026-12-08)

Screenshots: `screenshots/` (homepage day/night desktop+mobile incl. parked vans and house, five inner pages at 1440, three at 390).

## Navigation (matches https://smartexpedite.com/contact)
Header and mobile menu: Home, Shippers, Carriers, Services, About, Contact (+ Open Web App, Get a Quote). "How It Works" removed from header, mobile menu and footer; no separate page existed. Policy pages stay in the footer.

## One public quote: /#quote
Removed from Shippers: the animated "Instant Quote Entry / Selected Carrier Offer / Pricing Transparency" demo, the embedded capacity map (iframe of /truck-rate-map.html) and the rate-calculator form (plus the "Live Carrier Rates" hero ticker). Every "Get a Quote" on the site links to /#quote. The homepage quote keeps its validation, saved details and account handoff; the standalone /truck-rate-map.html file (an original page) is untouched but no longer embedded or linked.

## Opening view
`src/home/HeroApp.jsx`: the real shipper-app cutout with its own "Create with AI" row ringed, one sentence ("Describe your load by text or voice. The app drafts the shipment details for you to review before you post." — as built in mobileapp/src/features/ai) and "Get the app" → #apps. Beside the headline from 1180px; a compact strip below the intro on smaller screens. Open Web App stays in the header.

## Parked vans
New dock photo: three vans nose-in in marked stalls by the lawn, clear of all dock doors; logo decals on their side panels; night version regraded with new lamp positions. Applies to the homepage and the Shippers hero.

## Inner pages
- Shippers: hero → Get a Quote; one 5-step "From Quote to Delivery" process (#process) that separates estimate, offer and booking; pricing centred; rate factors kept.
- Carriers: removed unverified testimonials, a mid-page and a closing CTA that duplicated #apply.
- Services: hero names the services (no "unrivaled", no 2-hour promise), jump links to its three groups; removed the duplicated process and pricing sections.
- About: removed "What You Can Expect" (repeated the values).
- Contact: captcha loads locally through a same-origin dev/preview proxy (`/contact-api` in vite.config.js; the worker only allows https://smartexpedite.com); the phone option dials (331) 300-7200 from the approved policy pages.

## Remaining
- Carriers still shows "7,000+" and "98%" metrics and an "8% fee" model that need owner confirmation.
- The van now slows in tight bends (turn-rate limit) because the shorter captions made the curves tighter.
