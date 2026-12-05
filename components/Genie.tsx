"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "./useFrame";
import { clamp, reduceMotion, warp } from "@/lib/frame";

const STEPS = 28;

/**
 * Genie scroll, matched to the reference clip. While you scroll, every panel is squeezed
 * from both sides into an hourglass: the sides bow inward, most at the middle of the
 * screen and less toward the top and bottom edges. How hard it pinches follows your scroll
 * speed, and a spring snaps it back to a plain rectangle when you stop.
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

    const sp = spring.current;
    const target = Math.pow(clamp(Math.abs(warp.v) / 14), 0.8);
    sp.v += (target - sp.s) * 0.16;
    sp.v *= 0.72;
    sp.s += sp.v;
    const a = Math.max(0, sp.s);

    if (a < 0.003 && Math.abs(sp.v) < 0.003) {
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

    const left: string[] = [];
    const right: string[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const y = i / STEPS;
      const vy = clamp((r.top + y * r.height) / vh);
      // 1 at the middle of the screen, 0.45 at the top and bottom edges
      const bell = 1 - 0.55 * Math.pow(Math.abs(2 * vy - 1), 1.6);
      const inset = a * 6.5 * bell; // % of the panel width, per side
      left.push(`${inset.toFixed(2)}% ${(y * 100).toFixed(2)}%`);
      right.unshift(`${(100 - inset).toFixed(2)}% ${(y * 100).toFixed(2)}%`);
    }
    el.style.clipPath = `polygon(${left.join(",")},${right.join(",")})`;
    el.style.transform = `scaleX(${(1 - a * 0.025).toFixed(4)})`;
  });

  return (
    <div ref={ref} className={`genie ${className}`}>
      {children}
    </div>
  );
}
