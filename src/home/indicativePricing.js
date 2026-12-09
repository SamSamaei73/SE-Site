// Public preview configuration, copied from the Smart Expedite app's
// backend/SQL/migrate.sql: vehicle_load_fit_profiles, pricing_config,
// equipment_pricing_rules, shipper_pricing_tiers and platform_fee_rules.
// Monetary coefficients below are in USD cents. These are seed values,
// not a live account policy or measured market averages.
export const PREVIEW_POLICY = {
  shortHaulMiles: 200,
  minimumFreight: 15000,
  publicWeightLimit: 10000,
  // Model the default DIRECT / SMART_CORE shipper, without negotiated discounts.
  shipperFeeBasisPoints: 800,
  minimumShipperFee: 4000,
  equipment: {
    'cargo-van-low':     { flat: 15000, lowPerMile: 70,  highPerMile: 100, maxLbs: 2500 },
    'cargo-van-high':    { flat: 17500, lowPerMile: 75,  highPerMile: 105, maxLbs: 3000 },
    'sprinter-extended': { flat: 17500, lowPerMile: 75,  highPerMile: 105, maxLbs: 3000 },
    'straight-12-16':    { flat: 22000, lowPerMile: 85,  highPerMile: 135, maxLbs: 7000 },
    'straight-17-20':    { flat: 22000, lowPerMile: 125, highPerMile: 180, maxLbs: 10000 },
    'straight-20-26':    { flat: 22000, lowPerMile: 145, highPerMile: 210, maxLbs: 12000 },
  },
};

// Provisional model: short hauls use the configured floor. Longer hauls use
// the midpoint of the selected vehicle's own mileage range, subject to that
// floor. Weight determines eligibility. Pieces, dates and free-text notes
// have no numerical tariff here. No carrier deductions or optional services.
export function indicativeEstimateCents(miles, equipment, weightLbs) {
  const vehicle = PREVIEW_POLICY.equipment[equipment];
  if (!vehicle || !Number.isFinite(miles) || miles <= 0 || !Number.isFinite(weightLbs)
      || weightLbs <= 0 || weightLbs > Math.min(vehicle.maxLbs, PREVIEW_POLICY.publicWeightLimit)) return null;

  const floor = Math.max(PREVIEW_POLICY.minimumFreight, vehicle.flat);
  const midpoint = (vehicle.lowPerMile + vehicle.highPerMile) / 2;
  const freight = miles <= PREVIEW_POLICY.shortHaulMiles ? floor : Math.max(floor, Math.round(miles * midpoint));
  const fee = Math.max(PREVIEW_POLICY.minimumShipperFee, Math.round(freight * PREVIEW_POLICY.shipperFeeBasisPoints / 10000));
  return freight + fee;
}
