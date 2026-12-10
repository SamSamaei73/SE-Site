import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { ShaderMount } from "@paper-design/shaders";
import { Link, type To } from "react-router-dom";
import { Sparkles } from "lucide-react";
import "./liquid-metal-button.css";

interface LiquidMetalButtonProps {
  label?: string;
  onClick?: () => void;
  viewMode?: "text" | "icon";
  href?: string;
  to?: To;
}

export function LiquidMetalButton({ label = "Get Started", onClick, viewMode = "text", href, to }: LiquidMetalButtonProps) {
  const surface = useRef<HTMLSpanElement>(null);
  const shader = useRef<ShaderMount | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);

  useEffect(() => {
    const host = surface.current;
    if (!host) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let generation = 0;
    let visible = false;
    async function sync() {
      const current = ++generation;
      if (!visible || reduced.matches) {
        shader.current?.dispose();
        shader.current = null;
        return;
      }
      if (shader.current || !host) return;
      try {
        const { ShaderMount, liquidMetalFragmentShader } = await import("@paper-design/shaders");
        if (generation !== current) return;
        shader.current = new ShaderMount(host, liquidMetalFragmentShader, {
          u_repetition: 4, u_softness: 0.5, u_shiftRed: 0.3, u_shiftBlue: 0.3,
          u_distortion: 0, u_contour: 0, u_angle: 45, u_scale: 8, u_shape: 1,
          u_offsetX: 0.1, u_offsetY: -0.1, u_originX: 0.5, u_originY: 0.5,
          u_fit: 2, u_rotation: 0, u_isImage: false, u_worldWidth: 0, u_worldHeight: 0,
          u_colorTint: [1, 1, 1, 1], u_colorBack: [0, 0, 0, 0],
        }, undefined, 0.6);
      } catch {
        // The CSS chrome rim also renders on devices without WebGL2.
        host.replaceChildren();
      }
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      void sync();
    });
    visibility.observe(host);
    reduced.addEventListener("change", sync);
    return () => {
      generation++;
      visibility.disconnect();
      reduced.removeEventListener("change", sync);
      window.clearTimeout(timer.current);
      shader.current?.dispose();
      shader.current = null;
    };
  }, []);

  const click = (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const button = event.currentTarget;
      const box = button.getBoundingClientRect();
      setRipple({
        x: event.detail ? event.clientX - box.left : box.width / 2,
        y: event.detail ? event.clientY - box.top : box.height / 2,
        id: event.timeStamp,
      });
      shader.current?.setSpeed(2.4);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => shader.current?.setSpeed(button.matches(":hover") ? 1 : 0.6), 300);
    }
    onClick?.();
  };
  const props = {
    className: "liquid-metal-button lm-chrome", "aria-label": label, "data-mode": viewMode,
    onClick: click, onPointerEnter: () => shader.current?.setSpeed(1),
    onPointerLeave: () => shader.current?.setSpeed(0.6),
  };
  const layers = <>
    <span className="lm-shader" ref={surface} aria-hidden="true" />
    <span className="lm-face" aria-hidden="true" />
    <span className="lm-label" aria-hidden="true">{viewMode === "icon" ? <Sparkles size={16} /> : label}</span>
    {ripple && <span key={ripple.id} className="lm-ripple" aria-hidden="true"
      style={{ left: ripple.x, top: ripple.y }} onAnimationEnd={() => setRipple(null)} />}
  </>;
  if (to) return <Link {...props} to={to}>{layers}</Link>;
  return href ? <a {...props} href={href}>{layers}</a> : <button {...props} type="button">{layers}</button>;
}
