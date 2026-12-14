"use client";

import { useEffect, useRef } from "react";
import { subscribe, warp, clamp, reduceMotion } from "@/lib/frame";

type Star = { x: number; y: number; z: number };

/**
 * Hyperspace tunnel on the cream canvas: thin ink lines rush out of the centre and speed up
 * with your scroll. It only lives behind the hero; a cream veil fades it out as you scroll on.
 */
export default function Warp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const veil = veilRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still = reduceMotion();
    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let f = 1;
    let stars: Star[] = [];
    let rings: number[] = [];
    let speed = 0.0025;
    let last = 0;

    const spawn = (z = Math.random()): Star => {
      const a = Math.random() * Math.PI * 2;
      const r = 0.1 + Math.pow(Math.random(), 0.7) * 1.5;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: Math.max(z, 0.03) };
    };

    function draw(dt: number) {
      const fade = clamp(window.scrollY / (window.innerHeight * 0.85));
      veil.style.opacity = String(fade);
      if (fade >= 1) return; // fully hidden: save the battery

      const vel = Math.abs(warp.v);
      const target = 0.0022 + clamp(vel / 70) * 0.03;
      speed += (target - speed) * 0.08;
      const stretch = 5 + clamp(vel / 50) * 22;

      ctx!.fillStyle = still ? "#fcf5eb" : `rgba(252,245,235,${0.3 - clamp(speed * 6, 0, 0.16)})`;
      ctx!.fillRect(0, 0, w, h);

      ctx!.lineWidth = 1;
      for (let i = 0; i < rings.length; i++) {
        rings[i] -= speed * 0.55 * dt;
        if (rings[i] <= 0.04) rings[i] += 1;
        const z = rings[i];
        const r = (Math.min(w, h) * 0.1) / z;
        if (r > Math.hypot(w, h)) continue;
        ctx!.strokeStyle = `rgba(17,27,33,${clamp(1 - z) * 0.13})`;
        ctx!.beginPath();
        ctx!.arc(cx, cy, r, 0, Math.PI * 2);
        ctx!.stroke();
      }

      for (const s of stars) {
        const z0 = s.z + speed * stretch;
        s.z -= speed * dt;
        const x1 = cx + (s.x / s.z) * f;
        const y1 = cy + (s.y / s.z) * f;
        if (s.z <= 0.03 || x1 < -50 || x1 > w + 50 || y1 < -50 || y1 > h + 50) {
          Object.assign(s, spawn(1));
          continue;
        }
        const x0 = cx + (s.x / z0) * f;
        const y0 = cy + (s.y / z0) * f;
        ctx!.strokeStyle = `rgba(17,27,33,${clamp(1 - s.z) * 0.5 + 0.05})`;
        ctx!.lineWidth = (1 - s.z) * 1.6 + 0.4;
        ctx!.beginPath();
        ctx!.moveTo(x0, y0);
        ctx!.lineTo(x1, y1);
        ctx!.stroke();
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h * 0.5;
      f = Math.min(w, h) * 0.5;
      const n = w < 640 ? 80 : w < 1100 ? 130 : 190;
      stars = Array.from({ length: n }, () => spawn());
      rings = Array.from({ length: 7 }, (_, i) => (i + 0.5) / 7);
      ctx!.fillStyle = "#fcf5eb";
      ctx!.fillRect(0, 0, w, h);
      if (still) draw(0);
    }

    resize();
    window.addEventListener("resize", resize);
    let off = () => {};
    if (!still) {
      off = subscribe((t) => {
        const dt = clamp(t - last, 0, 50) / 16.7;
        last = t;
        draw(dt || 1);
      });
    }
    return () => {
      window.removeEventListener("resize", resize);
      off();
    };
  }, []);

  return (
    <div aria-hidden className="warp">
      <canvas ref={canvasRef} className="warp-canvas" />
      <div ref={veilRef} className="warp-veil" />
    </div>
  );
}
