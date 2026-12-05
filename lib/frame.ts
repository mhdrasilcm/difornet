// One shared requestAnimationFrame loop for every scroll-linked effect.
// Keeps the page smooth on phones: a single rAF, no per-component scroll listeners.

export type FrameCb = (t: number, moved: boolean) => void;

const subs = new Set<FrameCb>();
let raf = 0;
let lastY = 0;
let lastW = 0;
let lastH = 0;

/** Shared state: `v` is smoothed scroll velocity (px/frame), `boost` is set by sections (0..1). */
export const warp = { v: 0, boost: 0, focus: 0 };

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

/**
 * Rounded rectangle as a clip-path polygon whose corners are superellipses
 * (|x|^n + |y|^n = r^n, n > 2). Curvature goes to zero where the corner meets
 * the straight edge, so the join is G2-continuous, not a circular arc.
 */
export function squirclePolygon(w: number, h: number, ix: number, iy: number, r: number, n = 5, seg = 10) {
  const L = ix;
  const T = iy;
  const R = w - ix;
  const B = h - iy;
  const rad = Math.max(0, Math.min(r, (R - L) / 2, (B - T) / 2));
  const k = 2 / n;
  const f = (v: number) => Math.pow(Math.max(v, 0), k);
  const pts: string[] = [];
  const corner = (cx: number, cy: number, sx: number, sy: number, from: number, to: number) => {
    for (let i = 0; i <= seg; i++) {
      const u = from + ((to - from) * i) / seg;
      pts.push(`${(cx + sx * rad * f(Math.cos(u))).toFixed(1)}px ${(cy + sy * rad * f(Math.sin(u))).toFixed(1)}px`);
    }
  };
  const H = Math.PI / 2;
  corner(L + rad, T + rad, -1, -1, 0, H); // top-left: left edge -> top edge
  corner(R - rad, T + rad, 1, -1, H, 0); // top-right
  corner(R - rad, B - rad, 1, 1, 0, H); // bottom-right
  corner(L + rad, B - rad, -1, 1, H, 0); // bottom-left
  return `polygon(${pts.join(",")})`;
}

/** Points of a squircle (superellipse corners) rectangle, clockwise. */
export function squirclePoints(L: number, T: number, R: number, B: number, r: number, n = 5, seg = 10): [number, number][] {
  const rad = Math.max(0, Math.min(r, (R - L) / 2, (B - T) / 2));
  const k = 2 / n;
  const f = (v: number) => Math.pow(Math.max(v, 0), k);
  const pts: [number, number][] = [];
  const H = Math.PI / 2;
  const corner = (cx: number, cy: number, sx: number, sy: number, from: number, to: number) => {
    for (let i = 0; i <= seg; i++) {
      const u = from + ((to - from) * i) / seg;
      pts.push([cx + sx * rad * f(Math.cos(u)), cy + sy * rad * f(Math.sin(u))]);
    }
  };
  corner(L + rad, T + rad, -1, -1, 0, H);
  corner(R - rad, T + rad, 1, -1, H, 0);
  corner(R - rad, B - rad, 1, 1, 0, H);
  corner(L + rad, B - rad, -1, 1, H, 0);
  return pts;
}

/** clip-path: path() for a full-size cover with a squircle hole cut out of it. */
export function coverWithHole(w: number, h: number, hx: number, hy: number, hw: number, hh: number, r: number) {
  const pts = squirclePoints(hx, hy, hx + hw, hy + hh, r);
  const hole = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("") + "Z";
  return `path(evenodd, "M0 0H${w}V${h}H0Z${hole}")`;
}
