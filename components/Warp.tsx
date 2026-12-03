"use client";

import { useEffect, useRef } from "react";
import { subscribe, warp, clamp, reduceMotion } from "@/lib/frame";

const COLORS = ["#27d3ee", "#7c5cff", "#ff4d8d", "#f5c451", "#ffffff"];

// unit superellipse (n = 5): a box with curvature-continuous corners
const SQ: [number, number][] = Array.from({ length: 48 }, (_, k) => {
  const t = (k / 48) * Math.PI * 2;
  const c = Math.cos(t);
  const s = Math.sin(t);
  return [Math.sign(c) * Math.pow(Math.abs(c), 0.4), Math.sign(s) * Math.pow(Math.abs(s), 0.4)];
});

type Star = { x: number; y: number; z: number; c: string };

/** Hyperspace tunnel: stars + rings rush past. Scroll speed and the `warp.boost` value make it stretch. */
export default function Warp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const dim = dimRef.current!;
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
    let boost = 0;
    let last = 0;

    const spawn = (z = Math.random()): Star => {
      const a = Math.random() * Math.PI * 2;
      const r = 0.06 + Math.pow(Math.random(), 0.7) * 1.5;
      return {
        x: Math.cos(a) * r,
        y: Math.sin(a) * r,
        z: Math.max(z, 0.03),
        c: COLORS[(Math.random() * COLORS.length) | 0],
      };
    };

    function draw(dt: number) {
      const vel = Math.abs(warp.v);
      boost += (warp.boost - boost) * 0.06;
      const target = 0.0022 + clamp(vel / 70) * 0.03 + boost * 0.022;
      speed += (target - speed) * 0.08;
      const stretch = 5 + clamp(vel / 50) * 22 + boost * 30;

      ctx!.globalCompositeOperation = "source-over";
      ctx!.fillStyle = `rgba(5,5,12,${still ? 1 : 0.32 - clamp(speed * 6, 0, 0.18)})`;
      ctx!.fillRect(0, 0, w, h);

      // tunnel frames: squircle boxes (G2 corners) rushing toward you
      ctx!.lineWidth = 1.2;
      const asp = clamp(w / h, 0.7, 1.5);
      for (let i = 0; i < rings.length; i++) {
        rings[i] -= speed * 0.55 * dt;
        if (rings[i] <= 0.04) rings[i] += 1;
        const z = rings[i];
        const r = (Math.min(w, h) * 0.1) / z;
        if (r > Math.hypot(w, h)) continue;
        const a = clamp(1 - z) * (0.2 + boost * 0.3);
        ctx!.strokeStyle = `rgba(124,92,255,${a})`;
        ctx!.beginPath();
        for (let k = 0; k < SQ.length; k++) {
          const px = cx + SQ[k][0] * r * asp;
          const py = cy + SQ[k][1] * r;
          if (k === 0) ctx!.moveTo(px, py);
          else ctx!.lineTo(px, py);
        }
        ctx!.closePath();
        ctx!.stroke();
      }

      // stars as streaks
      ctx!.globalCompositeOperation = "lighter";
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
        ctx!.strokeStyle = s.c;
        ctx!.globalAlpha = clamp(1 - s.z) * 0.9 + 0.1;
        ctx!.lineWidth = (1 - s.z) * 1.8 + 0.4;
        ctx!.beginPath();
        ctx!.moveTo(x0, y0);
        ctx!.lineTo(x1, y1);
        ctx!.stroke();
      }
      ctx!.globalAlpha = 1;

      // dim the tunnel after the hero so text stays readable
      const d = clamp(window.scrollY / (window.innerHeight * 0.9));
      dim.style.opacity = String(0.1 + d * 0.5 - boost * 0.35);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h * 0.46;
      f = Math.min(w, h) * 0.5;
      const n = w < 640 ? 90 : w < 1100 ? 150 : 220;
      stars = Array.from({ length: n }, () => spawn());
      rings = Array.from({ length: 7 }, (_, i) => (i + 0.5) / 7);
      ctx!.fillStyle = "#05050c";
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
      <div ref={dimRef} className="warp-dim" />
      <div className="warp-glow" />
    </div>
  );
}
