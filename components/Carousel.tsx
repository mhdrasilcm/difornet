"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import { clamp, reduceMotion } from "@/lib/frame";
import type { Celebration } from "@/types";

const SLICES = 9; // vertical strips per card; together they bend the card around the cylinder
const GAP = 28;

function Art({ c }: { c: Celebration }) {
  return (
    <div className="car-art" style={{ "--h": c.hue } as React.CSSProperties}>
      <span className="car-kind">{c.kind}</span>
      <span className="car-title">{c.title}</span>
      <span className="car-note">{c.note}</span>
    </div>
  );
}

/**
 * Cylinder carousel. Every card is cut into vertical strips and each strip is placed
 * on the inside wall of a big cylinder, so the cards themselves bend around you.
 * Scrolling spins the cylinder.
 */
export default function Carousel({ items }: { items: Celebration[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const geo = useRef({ C: 3000, shift: 0 });
  const active = useRef(0);
  const [on, setOn] = useState(0);
  const [still, setStill] = useState(false);
  const [dims, setDims] = useState({ cw: 320, ch: 220, R: 400 });
  const n = items.length;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
  }, []);

  useEffect(() => {
    if (still) return;
    const measure = () => {
      const vw = window.innerWidth;
      const cw = Math.round(Math.min(vw * 0.72, 520));
      const ch = Math.round(cw * 0.68);
      const C = n * (cw + GAP);
      const R = C / (2 * Math.PI);
      geo.current.C = C;
      geo.current.shift = cw + GAP;
      setDims({ cw, ch, R });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [still, n]);

  useFrame(() => {
    const el = wrap.current;
    const d = drum.current;
    if (still || !el || !d) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -vh || r.top > vh * 2) return;
    const p = clamp(-r.top / (r.height - vh));
    const { C, shift } = geo.current;
    const theta = ((p * (n - 1) * shift) / C) * 360;
    d.style.transform = `translateZ(${dims.R}px) rotateY(${theta.toFixed(3)}deg)`;
    const idx = Math.round(p * (n - 1));
    if (idx !== active.current) {
      active.current = idx;
      setOn(idx);
    }
  });

  const cur = items[on] ?? items[0];

  if (still) {
    return (
      <div className="wrap car-still">
        {items.map((c) => (
          <div key={c.id}>
            <Art c={c} />
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    );
  }

  const { cw, ch, R } = dims;
  const sw = cw / SLICES;
  const C = n * (cw + GAP);

  return (
    <div ref={wrap} className="car" style={{ "--n": n } as React.CSSProperties}>
      <div className="car-stage">
        <div
          ref={view}
          className="car-view"
          style={{ perspective: `${Math.round(R * 2.1)}px`, height: `${ch + 120}px` }}
          aria-hidden
        >
          <div className="car-tilt">
            <div
              ref={drum}
              className="car-drum"
              style={{ width: cw, height: ch, "--cw": `${cw}px` } as React.CSSProperties}
            >
              {items.map((c, i) =>
                Array.from({ length: SLICES }, (_, k) => {
                  const arc = i * (cw + GAP) + (k + 0.5) * sw - cw / 2;
                  const a = (arc / C) * 360;
                  return (
                    <div
                      key={`${c.id}-${k}`}
                      className="car-slice"
                      style={{
                        width: sw + 0.8,
                        height: ch,
                        left: cw / 2 - sw / 2,
                        transform: `rotateY(${-a}deg) translateZ(${-R}px)`,
                      }}
                    >
                      <div className="car-slab" style={{ width: cw, height: ch, left: -(k * sw) }}>
                        <Art c={c} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="car-caption" aria-live="polite">
          <p className="car-count">
            {String(on + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </p>
          <h3>
            {cur.title} <span>{cur.note}</span>
          </h3>
          <p>{cur.text}</p>
          <a href="#contact" data-topic={cur.topic} className="btn">
            Order a {cur.kind.toLowerCase()} site
          </a>
        </div>
      </div>
    </div>
  );
}
