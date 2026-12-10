/**
 * Vitra — Glass Pricing Section, by Code and Chill.
 * https://codeandchill.store/components
 * Adapted with a per-load payout presentation for Smart Expedite.
 */
import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import "./vitra-glass-pricing.css";

export const IMAGES = { backdrop: "/assets/pages/payout-port.webp" };
export type VitraBilling = "monthly" | "yearly";
export type VitraPlan = { id: string; name: string; monthly: number; yearly: number; features: string[]; popular?: boolean };
export type PayoutPlan = { name: string; fee: string; net: string; schedule: string; terms: string[]; featured?: boolean };
export type VitraPricingProps = {
  plans?: VitraPlan[]; image?: string; defaultYearly?: boolean; defaultSelected?: string;
  currency?: string; ctaLabel?: string; tilt?: number; water?: boolean; className?: string;
  onSelect?: (plan: VitraPlan, billing: VitraBilling) => void;
  onBillingChange?: (billing: VitraBilling) => void;
};
type PayoutProps = Pick<VitraPricingProps, "image" | "tilt" | "water" | "className"> & {
  payouts: PayoutPlan[]; applicationUrl: string;
};
export const DEFAULT_PLANS: VitraPlan[] = [
  { id: "free", name: "Free Plan", monthly: 0, yearly: 0, features: ["Send up to 2 transfers per month", "Basic transaction history", "Email support", "Limited currency support (USD, EUR, GBP)", "Basic security features"] },
  { id: "standard", name: "Standard Plan", monthly: 9.99, yearly: 7.99, popular: true, features: ["Unlimited transfers", "Transaction history with export options", "Priority email support", "Expanded currency support", "Advanced security features"] },
  { id: "pro", name: "Pro Plan", monthly: 19.99, yearly: 15.99, features: ["Unlimited transfers with priority processing", "Comprehensive transaction analytics", "24/7 priority support", "Full currency support", "Enhanced security features"] },
];

type CardContent = {
  name: string; amount: string; unit?: string; meta: string; schedule?: string;
  features: string[]; badge?: string; net?: string; cta: string; href?: string;
  selected?: boolean; choose?: () => void;
};

const digits = Array.from("0123456789");
function Odometer({ amount, unit }: Pick<CardContent, "amount" | "unit">) {
  return <div className="vt-amount">
    <span className="vt-sr">{amount}{unit}</span>
    <span aria-hidden="true" className="vt-price">{Array.from(amount).map((char, index) =>
      /\d/.test(char) ? <span className="vt-odo" key={index}><span className="vt-odo-col"
        style={{ "--digit": Number(char), "--delay": `${index * 45}ms` } as CSSProperties}>
        {digits.map(n => <span key={n}>{n}</span>)}
      </span></span> : <span key={index}>{char}</span>
    )}{unit && <small>{unit}</small>}</span>
  </div>;
}

function PlanCard({ plan, index, tilt, reduced }: { plan: CardContent; index: number; tilt: number; reduced: boolean }) {
  const nameId = useId();
  const rx = useSpring(0, { stiffness: 120, damping: 20 });
  const ry = useSpring(0, { stiffness: 120, damping: 20 });
  function move(e: PointerEvent<HTMLElement>) {
    if (reduced || !tilt || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ry.set((x - .5) * tilt);
    rx.set((.5 - y) * tilt * .82);
    e.currentTarget.style.setProperty("--glare-x", `${100 * x}%`);
    e.currentTarget.style.setProperty("--glare-y", `${100 * y}%`);
  }
  const reset = () => { rx.set(0); ry.set(0); };
  const action = <><span>{plan.cta}</span><span className="vt-chip" aria-hidden="true">{plan.selected ? <Check size={16} /> : <ArrowRight size={16} />}</span></>;
  return <article aria-labelledby={nameId} className={cn("vt-slot", plan.badge && "is-featured")}
    onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} style={{ "--order": index } as CSSProperties}>
    <motion.div className="vt-card" style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry, transformPerspective: 1100 }}>
      <span className="vt-rim" aria-hidden="true" /><span className="vt-sheen" aria-hidden="true" /><span className="vt-glare" aria-hidden="true" />
      {plan.badge && <span className="vt-badge">{plan.badge}</span>}
      <header className="vt-head">
        <Odometer key={plan.amount} amount={plan.amount} unit={plan.unit} />
        <p className="vt-meta">{plan.meta}</p>
        <h3 id={nameId}>{plan.name}</h3>
        {plan.schedule && <p className="vt-schedule">{plan.schedule}</p>}
      </header>
      <hr className="vt-rule" />
      <ul className="vt-feats">{plan.features.map(feature => <li key={feature}>
        <span className="vt-check" aria-hidden="true"><Check size={13} strokeWidth={2.4} /></span>{feature}
      </li>)}</ul>
      <div className="vt-bottom">
        {plan.net && <div className="vt-example"><small>Example on $1,000 after approved adjustments</small><strong>You receive {plan.net}</strong></div>}
        {plan.href ? <a className="vt-cta" href={plan.href}>{action}</a> :
          <button type="button" className="vt-cta" aria-pressed={plan.selected} onClick={plan.choose}>{action}</button>}
      </div>
    </motion.div>
  </article>;
}

export default function VitraPricing(props: VitraPricingProps | PayoutProps = {}) {
  const { image = IMAGES.backdrop, tilt = 11, water = true, className } = props;
  const subscriptions = "payouts" in props ? undefined : props;
  const payouts = "payouts" in props ? props.payouts : undefined;
  const plans = subscriptions?.plans ?? DEFAULT_PLANS;
  const currency = subscriptions?.currency ?? "$";
  const [yearly, setYearly] = useState(subscriptions?.defaultYearly ?? false);
  const [selected, setSelected] = useState(subscriptions?.defaultSelected ?? plans.find(p => p.popular)?.id ?? plans[0]?.id);
  const [announcement, setAnnouncement] = useState("");
  const billing: VitraBilling = yearly ? "yearly" : "monthly";
  const reduce = useReducedMotion() ?? false;
  const stage = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const filterId = "vt-water-" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 40, damping: 18 }), sy = useSpring(py, { stiffness: 40, damping: 18 });

  useEffect(() => {
    const section = stage.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { section.dataset.visible = "true"; observer.disconnect(); }
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const row = grid.current;
    if (!row) return;
    const media = matchMedia("(max-width: 820px)");
    const centerFeatured = () => {
      if (!media.matches) return;
      const card = row.querySelector<HTMLElement>(".is-featured");
      if (card) row.scrollLeft = card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2;
    };
    centerFeatured();
    media.addEventListener("change", centerFeatured);
    return () => media.removeEventListener("change", centerFeatured);
  }, [plans, payouts]);

  const cards: CardContent[] = "payouts" in props ? props.payouts.map(plan => ({
    name: plan.name, amount: plan.fee, meta: "Accelerated-payment fee", schedule: plan.schedule, features: plan.terms,
    badge: plan.featured ? "Fastest payout option" : undefined, net: plan.net, cta: "Create Carrier Account", href: props.applicationUrl,
  })) : plans.map(plan => ({
    name: plan.name, amount: plan.monthly ? currency + plan[billing].toFixed(2) : "Free", unit: plan.monthly ? "/m" : "",
    meta: !plan.monthly ? "Free forever" : yearly ? `${currency}${(plan.yearly * 12).toFixed(2)} billed yearly` : "Billed monthly",
    features: plan.features, badge: plan.popular ? "Popular" : undefined, cta: props.ctaLabel ?? "Get Started",
    selected: selected === plan.id, choose: () => {
      setSelected(plan.id); setAnnouncement(`${plan.name} selected.`); props.onSelect?.(plan, billing);
    },
  }));
  const save = Math.max(0, ...plans.filter(p => p.monthly > 0).map(p => Math.round((1 - p.yearly / p.monthly) * 100)));
  return <section ref={stage} className={cn("vt-stage", className)} aria-label={subscriptions ? "Pricing" : "Compare carrier payment plans"}
    style={water ? { "--vt-water": `url(#${filterId})` } as CSSProperties : undefined}
    onPointerMove={e => {
      if (reduce || e.pointerType !== "mouse") return;
      const box = e.currentTarget.getBoundingClientRect();
      px.set(-20 * ((e.clientX - box.left) / box.width - .5));
      py.set(-12 * ((e.clientY - box.top) / box.height - .5));
    }} onPointerLeave={() => { px.set(0); py.set(0); }}>
    <motion.img className="vt-photo" aria-hidden="true" src={image} alt="" loading="lazy" draggable={false} style={{ x: reduce ? 0 : sx, y: reduce ? 0 : sy }} />
    <div className="vt-shade" aria-hidden="true" />
    {water && <svg className="vt-defs" width="0" height="0" aria-hidden="true"><filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="2" seed="7" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="32" xChannelSelector="R" yChannelSelector="G" />
      <feGaussianBlur stdDeviation="7" />
    </filter></svg>}
    <div ref={grid} className="vt-grid" tabIndex={0} aria-label="Plans" role="group">
      {cards.map((plan, index) => <PlanCard key={plan.name} plan={plan} index={index} tilt={tilt} reduced={reduce} />)}
    </div>
    {subscriptions && <div className="vt-billing-row">
      <button className="vt-billing" type="button" role="switch" aria-checked={yearly} onClick={() => {
        setYearly(!yearly); subscriptions.onBillingChange?.(yearly ? "monthly" : "yearly");
      }}><span className="vt-switch" aria-hidden="true" />Billed Yearly {yearly && save > 0 && <small>Save {save}%</small>}</button>
      <span className="vt-sr" role="status">{announcement}</span>
    </div>}
  </section>;
}
