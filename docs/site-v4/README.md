# Site v4: open bays, asphalt road, photographic van, foreground trees, delivery arrival (2026-12-08)

Screenshots: `screenshots/` (dock with opened bays, a canopy crossing, the arrival on desktop/laptop/mobile in day and night, Shippers hero day/night).

- **Dock:** the approved composition is restored (`assets-src/scenery/dock-original.png`: vans at bays 4 and 5, one by the lawn). `scripts/open-dock-bays.mjs` raises the two shutters behind the vans by replacing only the shutter pixels above each van roof with bay 2's interior (measured: header ~40, shutter 75–118, van roof 150–190). Night version regraded with interior glow for both bays; used by the homepage and the Shippers hero.
- **Headings:** full stops removed from display headings (h1 "Your Direct Connection to Trusted Carriers", Shippers and Carriers heroes, "Factoring Headaches vs Simple Smart Expedite Pay", a Carriers subheading) and from the About pull quote; the slogan is shown as "Direct  Transparent  Secure" with spacing (hero and footer). Paragraphs, policy numbering, URLs and data unchanged.
- **Road:** asphalt texture (`asphalt.webp`, generated, seamless) with a concrete-grey shoulder, thin inset edge lines and a muted yellow centre dash; soft contact shadow; dimmer at night. Same route path and van alignment.
- **Van:** photographic top-down render cutout (`van-top.webp`, Figma AI) inside the existing movement wrapper; original logo on the roof turned so it is never upside down or mirrored; contact shadow; headlight beams at night. A top view rotates through bends without appearing to roll.
- **Foreground:** up to four large tree crowns on a layer above the van (trunks just below the road on crossing stretches), placed only where they clear text, forms and photo plates; none fit beside the narrow mobile road.
- **Arrival:** over the last screen the scroll reference eases from 58% to 94% of the viewport (strictly increasing, so reverse is continuous). Measured at reading pace: at arrival the recipient, packages and van are all in view (recipient top 335px at 1440×900, 191px at 1280×720, 557px at 390×844) and the scene stays visible for a further stretch of scrolling. A recipient holding a box (Figma AI cutout) stands at the front door and appears with the packages; porch-lit at night.

Figma AI generations this round: 2 (van, recipient).
