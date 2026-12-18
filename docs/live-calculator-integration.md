# Live Calculator: integrations and open backend work

The homepage Live Calculator (`src/home/QuoteCard.jsx`) runs entirely in the
browser on www.smartexpedite.com. This note records what it connects to today
and what the Smart Expedite web app (smartexpedite.app) still needs before the
locked Average Rate and the truck request can complete end to end. Nothing
here is simulated as a success: where a backend piece is missing, the site
hands the visitor to the app instead.

## Services the calculator uses

| Purpose | Service | Notes |
|---|---|---|
| Map tiles | OpenStreetMap standard tiles via Leaflet | Shown with a dark CSS filter. The OSM tile policy is not meant for production traffic. |
| Road route and miles | OSRM public demo (`router.project-osrm.org`) | Same integration as before, about 1 request a second. Self-host OSRM or use a commercial router before launch. |
| ZIP Codes | Zippopotam, with a Nominatim exact postal-code lookup as fallback | Unchanged. |
| City picked from the instant list | Nominatim structured search (`city` + `state`), one request per selection | Allowed by the Nominatim usage policy. |
| Typing suggestions (cities, streets, addresses) | Photon (`photon.komoot.io`), OpenStreetMap-based | **New endpoint.** Nominatim's policy forbids autocomplete, and no existing service offers it (the app does ZIP to city only). The public Photon instance is fair-use: self-host Photon or use a commercial geocoder for production. Results are limited to the US by bounding box and `countrycode`, never by the visitor's location. |
| First-keystroke suggestions | Bundled list of US city names (`src/home/usPlaces.js`) | Names only, no coordinates. |

The network markers on the map (`src/home/networkFleet.js`) are illustrative
coverage around freight hubs. They are not carriers, vehicles, GPS positions or
availability, and the map labels them that way.

## Average Rate: missing endpoint

The real pricing logic lives in the app backend
(`backend/app/services/pricing_service.py`, with constants in the database). It
is used only for carrier bid guidance. There is no shipper-facing or public
estimate endpoint.

The website therefore never calculates or receives a price. The locked card
shows placeholder bars that encode no number, so nothing can be read from the
HTML, client data or network responses.

To show the rate to signed-in shippers, the app needs:

1. An authenticated endpoint, for example `POST /api/v1/shipper/rate-estimate`,
   that takes the route (stops or miles) and `vehicle_type` and returns the
   Average Rate. The business still has to define "Average Rate": the midpoint
   of `calculate_suggested_range` and whether the shipper fee is included are
   candidates.
2. A screen in the app that shows that estimate after registration or sign-in,
   using the draft below.

The Average Rate stays locked on the website in every case. The marketing site cannot tell whether a visitor is signed in. The Supabase
session lives in smartexpedite.app's localStorage, and the API's CORS
allowlist excludes www.smartexpedite.com. Signed-in shippers are covered by
the **Sign in** link, and the app already sends a signed-in shipper from the
registration page to the dashboard.

## Shipment draft handoff: missing on the app side

**Show rate** and **Create account** link to the app's Sign up page, where the
visitor chooses an account type (`/signup`, the sign-up tab of `Auth.tsx`).
**Sign in** links to `/auth/login`. Both carry the shipment draft in the URL
fragment:

```
https://smartexpedite.app/signup#se_draft=<base64url JSON>
```

The fragment is never sent to a server or in a Referer header. The JSON is:

```json
{ "v": 1, "source": "website-calculator", "miles": 281.4,
  "form": { "pickupStreet1": "", "pickupCity": "Chicago", "pickupState": "IL", "pickupZip": "",
            "pickupLat": "41.87", "pickupLon": "-87.62", "delivery…": "…",
            "vehicle": "CARGO_VAN_HIGH", "pickupDate": "2026-12-19", "pickupTime": "",
            "weight": "2800", "numberOfPieces": "", "itemGroups": [], "equipment": ["LIFT_GATE"],
            "specialInstructions": "" } }
```

`form` uses the field names of the web app's StartBooking form state
(`frontend/src/pages/shipper/StartBooking.tsx`). The app does not read this
yet. It needs to:

1. On `/signup` and `/auth/login`, read `se_draft` from `location.hash`,
   validate it, keep it in sessionStorage, and clear the hash. The account-type
   choice then navigates to `/auth/shipper-register` (or another role's form),
   and the draft must survive that navigation.
2. After registration, onboarding or login, open StartBooking prefilled from
   it and show the estimate. Note that `Auth.tsx` currently returns users only
   to in-memory router state and drops query strings.

Until then, the visitor lands on the normal registration or login page and
re-enters the shipment in the app.

## Find a truck

There is no public lead or quote-request endpoint, and load creation
(`POST /api/v1/shipper/loads`) requires a signed-in shipper. **Find a truck**
validates the request on the site, then offers:

- **Create account** or **Sign in to post**, both carrying the draft above.
- **Email this request to Support**, which opens the visitor's own email app
  with the details filled in.

The site never says a truck was found, assigned or reserved. Vehicle types and
special requirements match the app's `VehicleType` and `BookingEquipmentType`
enums.
