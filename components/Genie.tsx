"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "./useFrame";
import { clamp, reduceMotion, warp } from "@/lib/frame";

const STEPS = 24;

/*
 * Genie scroll, built from measurements of the reference clip: the sides of each panel stay
 * straight and the panels get WIDER while you scroll (about +6% at the edge you are
 * heading toward, +2% at the far edge), so the gaps between panels turn into wedges.
 * A spring drives it from your scroll speed and snaps it back when you stop.
 * Tune the three numbers below.
 */
const WIDEN_NEAR = 0.06; // extra width at the leading edge, at full speed
const WIDEN_FAR = 0.02; // extra width at the trailing edge
const FULL_SPEED = 14; // px per frame that counts as "full speed"

export function Genie({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const spring = useRef({ s: 0, v: 0, dir: 1 });
  const still = useRef<boolean | null>(null);
  const dirty = useRef(false);

  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    still.current ??= reduceMotion();
    if (still.current) return;

    const sp = spring.current;
    if (Math.abs(warp.v) > 0.8) sp.dir = warp.v > 0 ? 1 : -1; // + = scrolling down
    const target = Math.pow(clamp(Math.abs(warp.v) / FULL_SPEED), 0.8);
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

    // widest point is scaled up; the rest is trimmed back with a clip so the sides slant
    const S = 1 + a * WIDEN_NEAR;
    const left: string[] = [];
    const right: string[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const y = i / STEPS;
      const vy = clamp((r.top + y * r.height) / vh);
      const lead = sp.dir > 0 ? 1 - vy : vy; // 1 at the edge the page is moving toward
      const f = 1 + a * (WIDEN_FAR + (WIDEN_NEAR - WIDEN_FAR) * Math.pow(lead, 1.3));
      const inset = Math.max(0, 50 * (1 - f / S));
      left.push(`${inset.toFixed(3)}% ${(y * 100).toFixed(2)}%`);
      right.unshift(`${(100 - inset).toFixed(3)}% ${(y * 100).toFixed(2)}%`);
    }
    el.style.clipPath = `polygon(${left.join(",")},${right.join(",")})`;
    el.style.transform = `scaleX(${S.toFixed(4)})`;
  });

  return (
    <div ref={ref} className={`genie ${className}`}>
      {children}
    </div>
  );
}
