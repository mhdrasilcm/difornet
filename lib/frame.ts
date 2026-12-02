// One shared requestAnimationFrame loop for every scroll-linked effect.
// Keeps the page smooth on phones: a single rAF, no per-component scroll listeners.

export type FrameCb = (t: number, moved: boolean) => void;

const subs = new Set<FrameCb>();
let raf = 0;
let lastY = 0;
let lastW = 0;
let lastH = 0;

/** Shared state: `v` is smoothed scroll velocity (px/frame), `boost` is set by sections (0..1). */
export const warp = { v: 0, boost: 0 };

function loop(t: number) {
  const y = window.scrollY;
  const w = window.innerWidth;
  const h = window.innerHeight;
  const moved = y !== lastY || w !== lastW || h !== lastH;
  warp.v += (y - lastY - warp.v) * 0.12;
  lastY = y;
  lastW = w;
  lastH = h;
  subs.forEach((cb) => cb(t, moved));
  raf = requestAnimationFrame(loop);
}

export function subscribe(cb: FrameCb) {
  subs.add(cb);
  if (subs.size === 1) {
    lastY = window.scrollY;
    raf = requestAnimationFrame(loop);
  }
  return () => {
    subs.delete(cb);
    if (subs.size === 0) cancelAnimationFrame(raf);
  };
}

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const smooth = (p: number) => p * p * (3 - 2 * p);

export function reduceMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
