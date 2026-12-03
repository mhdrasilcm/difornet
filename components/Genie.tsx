"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "./useFrame";
import { clamp, smooth, reduceMotion, warp } from "@/lib/frame";

const STEPS = 24;

/**
 * Genie scroll, driven by scroll speed. While you scroll, a stack of these cards is
 * pulled toward the edge the page is moving to (the dock): the sides bow inward in a
 * concave trumpet curve and the card tilts into a trapezoid. When you stop, a spring
 * snaps everything back to a plain rectangle.
 */
export function Genie({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const spring = useRef({ s: 0, v: 0 });
  const still = useRef<boolean | null>(null);
  const dirty = useRef(false);

  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    still.current ??= reduceMotion();
    if (still.current) return;

    // spring toward the current scroll speed (signed: + = scrolling down)
    const sp = spring.current;
    const t = clamp(warp.v / 30, -1, 1);
    const target = Math.sign(t) * Math.pow(Math.abs(t), 0.75);
    sp.v += (target - sp.s) * 0.14;
    sp.v *= 0.74;
    sp.s += sp.v;
    const a = sp.s;

    if (Math.abs(a) < 0.002 && Math.abs(sp.v) < 0.002) {
      if (dirty.current) {
        el.style.clipPath = "";
        el.style.transform = "";
        dirty.current = false;
      }
      return;
    }

    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -60 || r.top > vh + 60) return;
    dirty.current = true;

    const amt = Math.abs(a);
    const down = a > 0; // scrolling down: pinch toward the top of the screen
    const left: string[] = [];
    const right: string[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const y = i / STEPS;
      const vy = clamp((r.top + y * r.height) / vh);
      const d = down ? 1 - vy : vy; // 1 at the dock edge, 0 at the far edge
      const inset = amt * 9 * Math.pow(d, 2.2); // concave: bites hardest near the dock
      left.push(`${inset.toFixed(2)}% ${(y * 100).toFixed(2)}%`);
      right.unshift(`${(100 - inset).toFixed(2)}% ${(y * 100).toFixed(2)}%`);
    }
    el.style.clipPath = `polygon(${left.join(",")},${right.join(",")})`;
    el.style.transform = `perspective(1100px) rotateX(${(a * 7).toFixed(2)}deg) scaleX(${(1 - amt * 0.035).toFixed(4)})`;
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
