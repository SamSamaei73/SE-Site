import VitraPricing from "@/components/ui/vitra-glass-pricing";

const settings = { defaultYearly: false, tilt: 11, water: true, currency: "$", ctaLabel: "Get Started" };
export default function Demo(props: Partial<typeof settings> = {}) {
  const s = { ...settings, ...props };
  return <VitraPricing key={String(s.defaultYearly)} {...s} />;
}
