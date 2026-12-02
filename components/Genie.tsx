"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "./useFrame";
import { clamp, smooth, reduceMotion } from "@/lib/frame";

const STEPS = 10;

/**
 * Genie scroll: as the card rises into view it is pinched toward the bottom
 * centre of the screen (like a window leaving the macOS dock) and then
 * unfolds to full size.
 */
export function Genie({
  children,
  className = "",
  lag = 0,
}: {
  children: ReactNode;
  className?: string;
  lag?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef<number>(-1);
  const still = useRef<boolean | null>(null);

  useFrame((_, moved) => {
    const el = ref.current;
    if (!el) return;
    still.current ??= reduceMotion();
    if (still.current) return;
    if (!moved && last.current !== -1) return;

    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh - r.top - lag * vh) / Math.min(r.height, vh * 0.72));
    if (p === last.current) return;
    last.current = p;

    if (p >= 1) {
      el.style.clipPath = "";
      el.style.transform = "";
      el.style.opacity = "";
      return;
    }

    const e = 1 - smooth(p);
    const dock = clamp((vh - r.top) / r.height, 0, 1.4);
    const left: string[] = [];
    const right: string[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const y = i / STEPS;
      const d = dock - y;
      const closeness = d <= 0 ? 1 : Math.pow(1 - clamp(d / 0.85), 2);
      const inset = 44 * e * closeness;
      left.push(`${inset.toFixed(2)}% ${(y * 100).toFixed(1)}%`);
      right.unshift(`${(100 - inset).toFixed(2)}% ${(y * 100).toFixed(1)}%`);
    }
    el.style.clipPath = `polygon(${left.join(",")},${right.join(",")})`;
    el.style.transformOrigin = `50% ${clamp(dock) * 100}%`;
    el.style.transform = `translateY(${(e * 36).toFixed(1)}px) scaleX(${(1 - e * 0.16).toFixed(3)})`;
    el.style.opacity = String(0.3 + 0.7 * (1 - e));
  });

  return (
    <div ref={ref} className={`genie ${className}`}>
      {children}
    </div>
  );
}

/** Scroll-linked circular clip-path: the panel opens like an iris as you reach it. */
export function Iris({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  const still = useRef<boolean | null>(null);

  useFrame((_, moved) => {
    const el = ref.current;
    if (!el) return;
    still.current ??= reduceMotion();
    if (still.current) return;
    if (!moved && last.current !== -1) return;

    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh - r.top) / (vh * 0.95));
    if (p === last.current) return;
    last.current = p;
    if (p >= 1) {
      el.style.clipPath = "";
      return;
    }
    const radius = 6 + 150 * smooth(p);
    const cy = clamp((vh * 0.55 - r.top) / r.height) * 100;
    el.style.clipPath = `circle(${radius.toFixed(1)}% at 50% ${cy.toFixed(1)}%)`;
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
