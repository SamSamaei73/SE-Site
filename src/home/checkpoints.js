// Short captions from the existing shipper workflow and custody controls.
export const CHECKPOINTS = {
  'Create shipment': {
    icon: 'M3 7l9-4 9 4-9 4z M3 7v10l9 4 9-4V7 M12 11v10',
    bullets: ['Describe the load', 'Review the draft'],
  },
  'Request carrier offers': {
    icon: 'M3 4h18v12H9l-6 4z M7 8h10 M7 12h6',
    bullets: ['Post in your account', 'Receive carrier offers'],
  },
  'Select carrier': {
    icon: 'M3 5h12 M3 10h10 M3 15h6 M12 16l3 3 6-8',
    bullets: ['Compare offers', 'Confirm your carrier'],
  },
  Pickup: {
    icon: 'M2 5h12v12H2z M14 9h4l4 4v4h-8 M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
    bullets: ['Verify the carrier', 'Record pickup'],
    thumbnail: '/assets/home/scene/packages.webp',
  },
  'In transit': {
    icon: 'M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M19 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4 M5 14v-3h14V8',
    bullets: ['Track the shipment', 'View status updates'],
  },
  Delivery: {
    icon: 'M5 3h10l4 4v14H5z M14 3v5h5 M8 14l3 3 5-6',
    bullets: ['Verify the handoff', 'Capture and upload delivery photos'],
    thumbnail: '/assets/home/scene/receiving-photos-640.webp',
  },
};
