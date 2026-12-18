# Scenery source images

Generated 2026-12-08 with Figma AI image generation (model gpt-image-2.5-flare) in the
Figma file "Smart Expedite homepage scenery", for Smart Expedite's own use. Full-resolution
originals, downloaded from the generation results; never upscaled.

| File | Size | Content |
| --- | --- | --- |
| dock.png | 1536×864 | Start: the approved composition (dock-original.png: vans at bays 4 and 5, one by the lawn, bay 2 open with worker), with the two shutters behind the vans raised by scripts/open-dock-bays.mjs (targeted edit: only shutter pixels above the van roofs, filled from bay 2's interior) |
| house.png | 1536×864 | Delivery: American two-storey house, porch light, walkway, driveway and garage, sidewalk and curb along the bottom |
| packages.png | 1024×1024 | Three cardboard boxes on white; cut out and revealed on the porch when the van arrives |
| arrival.png | 1536×864 | Previous delivery warehouse; no longer used on the page |
| trees.png | 1536×864 | Six trees/shrubs on white, cut out by scripts/build-home-assets.mjs |
| lawn.png | 1024×1024 | Top-down lawn, colour-matched and mirror-tiled into the ground texture |

All share one brief: elevated aerial camera about 45°, warm early-morning sun from the upper
left, no vehicles or roads (the route and van are separate animated layers).

Night versions (`*-night-*.webp`) are not generated images: `scripts/build-home-assets.mjs`
grades the same pixels to evening and adds warm light at measured lamp, window and door
positions, so day and night line up exactly.

## Doorstep handover

The current homepage destination uses the built-in ImageGen photograph exported to
`public/assets/home/scene/handover-1280.webp` and `handover-640.webp`. The night theme
grades the same photograph in CSS.

Generation prompt

> Wide horizontal editorial photograph for the arrival scene on a professional expedited freight website. Photorealistic mid-distance view, landscape 3:2 composition. On the front steps of a modest Chicago suburban house, a courier in a plain dark forest-green work jacket and an adult recipient at the open doorway are visibly transferring ONE medium taped kraft carton, both supporting opposite corners naturally. Faces, anatomically correct hands and parcel in sharp focus in central 45% of frame, waist up to knees visible, a genuine candid exchange. Soft overcast late-afternoon daylight, warm porch practical light, muted sage siding, white door frame, brick steps, true-to-life skin and textures. At far left in soft background glimpse a correctly parked white cargo van at curb. Photo at eye level, not aerial, no floating UI, text, graphics, logos, watermark, no exaggerated poses. Leave modest breathing room around subjects, suitable for horizontal desktop and near-square mobile crops.

## Warehouse departure

The homepage uses the original warehouse composition with only the departing bay cleared. Its three `dock-departure-*.webp` plates combine `dock-original.png` with the matching `dock-vacated-day.webp` patch at (596, 211). `node scripts/open-departure-bay.mjs` builds them and also raises that bay's shutter, which the patch had left half down with an arched edge. The separate `public/assets/home/scene/van-departure-front.webp` shows the branded van facing the road. Its centre is registered at (691, 357) on the 1536 × 864 plate, 9 px left and 6 px up of the original crop, so the van's rear sits inside the open bay. `node scripts/departure-bay-frame.mjs` cuts that bay's left seal post from the plate into `dock-departure-frame.webp`, which is layered over the van so its rear passes behind the door frame.

The neighbouring bay 4 originally held a van facing the building, its nose under a half-lowered shutter. The same script now copies the opened bay 3 over it at bay 4's scale (0.93) and parks the same front-facing van cutout there, rear behind bay 4's left post (`scripts/parked-van.mjs`). It also writes the lossless `assets-src/scenery/dock-departure.png`.

## Shipper page

`node scripts/build-shipper-hero.mjs` writes `public/assets/pages/shipper-dock-{960,1536}.webp` from `dock-departure.png` (run `open-departure-bay.mjs` first). It parks the branded van facing out of bay 3 as well, so both vans have their rears inside open bays and their fronts on the apron, and it stages the existing carton cutout (`packages.webp`) on the apron in front of them.

Built-in ImageGen departure cutout prompt

> Create one isolated transparent photographic cutout of the white cargo van from reference 2, seen from the elevated camera of reference 1. The van has turned around in its parking space and faces OUT of the bay toward the viewer and slightly to screen right. Its rear is far upper left; its front grille, headlights and front bumper are nearest the viewer at lower right, about 5 o'clock. Preserve the white high roof, black trim and correctly oriented small SE logo on the side door. Match reference 1's perspective, natural daylight, foreshortened proportions and footprint. Roof clearly visible, short near-frontal three-quarter view, naturally upright verticals. Van alone with the full body and tires in frame, genuine transparent surroundings, no building or pavement.

Built-in ImageGen patch prompt

> Edit this photographic crop by removing only the parked white van and its shadow to reveal the empty grade-level loading bay and concrete apron where it stood. Continue the dark warehouse interior, the doorway sides, yellow bollards, and the concrete floor plausibly through the vacated space. Retain exactly the image framing, perspective and illumination and all pixels outside the vanished van and shadow. Keep the partial neighbouring dock at the right edge unchanged. No vehicle, new object, new door, platform, ramp or graphics.
