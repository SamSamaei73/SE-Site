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

## Dock underpass

The built-in ImageGen cutout is exported with transparency to
`public/assets/home/scene/dock-underpass.webp`. The back and arch face use
the same pixels on opposite sides of the moving van's layer.

Generation prompt

> A single isolated photorealistic miniature scene asset for an overhead logistics website. One compact, utilitarian weathered precast concrete PORTAL for a covered vehicle underpass in a freight depot. A clearly recognizable, tall dark semicircular arch mouth faces directly toward the bottom of the image and camera. View looking down from elevated three-quarter angle (about 45 degrees), perfectly centered, straight on with no sideways perspective. A short barrel-vaulted roof recedes UP the image; concrete headwall with an arched opening, flared short wing walls on either side, subtle concrete seams, a small amber clearance lamp and tiny black-and-yellow hazard stripes on wing wall tips. Van-sized, single lane, arched opening fills central 65 percent of width. Realistic worn pale gray concrete, understated soft upper-left sunlight. No lane or ground in front of the opening, no extended roadway leading out. True transparent background tightly surrounding the asset, isolated with only slight contact shadow. No vehicle, no people, no text, no greenery, no signage, no detached decoration. Architectural photographic cutout, good silhouette at small scale.
