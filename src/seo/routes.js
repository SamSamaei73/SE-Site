// One source for every public route's metadata: used by the pages at runtime and by
// scripts/prerender.mjs to write each route's static HTML head. Keywords follow the
// SEO keyword map: marketplace and expedited-freight terms for shippers, carrier
// recruitment terms only on /carriers.
export const SITE = 'https://smartexpedite.com';

export const ROUTES = {
  '/': {
    title: 'Expedited Freight Marketplace | Smart Expedite',
    description: 'Request offers from verified cargo van and straight truck carriers for time-critical freight. Smart Expedite Marketplace: direct, transparent, secure.',
    image: '/assets/home/og-home.jpg',
  },
  '/shippers': {
    title: 'Expedited Freight Shipping for Shippers | Smart Expedite',
    description: 'Expedited freight shipping for shippers, freight forwarders and 3PLs: request carrier offers, see the carrier rate and fee separately, and follow each load in the app.',
    image: '/assets/home/scene/dock-1536.webp',
  },
  '/carriers': {
    title: 'Cargo Van & Sprinter Van Loads for Owner-Operators | Smart Expedite',
    description: 'Smart Expedite for cargo van owner-operators and expedited carriers. Compare payout options, check application requirements and quote time-critical shipper loads.',
    image: '/assets/pages/carriers-1536.webp',
  },
  '/services': {
    title: 'Expedited Freight Services: Cargo Van & Straight Truck | Smart Expedite',
    description: 'Time-critical expedited freight services by cargo van, Sprinter van and straight truck, including JIT, line-down and AOG critical parts.',
    image: '/assets/pages/services-1536.webp',
  },
  '/about': {
    title: 'About Smart Expedite | Direct Shipper-to-Carrier Marketplace',
    description: 'Learn about Smart Expedite - built by a carrier, for shippers and carriers. Transparent expedited freight with no hidden broker spreads.',
  },
  '/book-a-demo': {
    title: 'Book a Demo | Smart Expedite',
    description: 'See Smart Expedite in action: a personalised 15-minute demo of creating shipments, live carrier bidding, tracking and transparent pricing.',
  },
  '/terms': {
    title: 'Terms of Service | Smart Expedite',
    description: 'Smart Expedite Terms of Service and Mobile Application Terms governing use of the freight platform for shippers and carriers.',
  },
  '/privacy': {
    title: 'Privacy Policy | Smart Expedite',
    description: 'How Smart Expedite collects, uses, shares and retains personal information across its website, shipper and carrier portals, and mobile applications.',
  },
  '/messaging': {
    title: 'Messaging Information | Smart Expedite',
    description: 'Smart Expedite SMS messaging information: message frequency, message and data rates, STOP and HELP keywords, and support contact.',
  },
  '/biometric': {
    title: 'Biometric Information Policy | Smart Expedite',
    description: 'Smart Expedite policy on biometric identifiers and information, including notice, written release, permitted use, and destruction timelines.',
  },
};

export function metaFor(path) {
  const m = ROUTES[path] || ROUTES['/'];
  return { ...m, url: `${SITE}${path === '/' ? '/' : path}`, image: `${SITE}${m.image || '/assets/home/og-home.jpg'}` };
}
