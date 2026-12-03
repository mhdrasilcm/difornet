"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "./useFrame";
import { clamp, smooth, reduceMotion, squirclePolygon } from "@/lib/frame";

type Props = {
  variant: "iris" | "curtain";
  className?: string;
  children?: ReactNode;
  /** extra zoom on the first child that settles to 1 as the reveal completes */
  zoom?: number;
};

/**
 * Scroll-scrubbed clip-path reveals (progress follows your scroll, so it can be
 * played forward and backward):
 *  - iris: a circle opens from the centre
 *  - curtain: a squircle slit opens from the middle to the full width
 */
export function ScrubClip({ variant, className = "", children, zoom = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  const still = useRef<boolean | null>(null);

  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    still.current ??= reduceMotion();
    if (still.current) return;

    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const q = smooth(clamp((vh * 0.95 - r.top) / (vh * 0.6)));
    if (q === last.current) return;
    last.current = q;

    const inner = el.firstElementChild as HTMLElement | null;
    if (q >= 1) {
      el.style.clipPath = "none";
      if (inner && zoom) inner.style.transform = "";
      return;
    }
    if (variant === "iris") {
      el.style.clipPath = `circle(${(q * 78).toFixed(2)}% at 50% 50%)`;
    } else {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const ix = ((1 - q) * w) / 2;
      el.style.clipPath = squirclePolygon(w, h, ix, 0, Math.min(28, Math.max(0, (w - 2 * ix) / 2)));
    }
    if (inner && zoom) inner.style.transform = `scale(${(1 + (1 - q) * zoom).toFixed(3)})`;
  });

  return (
    <div ref={ref} className={className} data-scrub={variant}>
      {children}
    </div>
  );
}
