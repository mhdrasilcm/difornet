"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import SiteArt from "./SiteArt";
import { clamp, reduceMotion } from "@/lib/frame";
import type { Celebration } from "@/types";

const SLICES = 8; // vertical strips per card; together they bend the card around the cylinder
const GAP = 10;

function Art({ c }: { c: Celebration }) {
  return <SiteArt kind={c.art} tone={c.tone} title={c.names} sub={c.line} />;
}

/**
 * Cylinder carousel. Each card is a miniature of a finished site, cut into vertical strips
 * and wrapped around the inside of a big tilted cylinder, so the cards themselves bend.
 * Scrolling spins the cylinder.
 */
export default function Carousel({
  items,
  heading,
  lead,
}: {
  items: Celebration[];
  heading: string;
  lead: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const geo = useRef({ C: 3000, shift: 0 });
  const active = useRef(0);
  const [on, setOn] = useState(0);
  const [still, setStill] = useState(false);
  const [dims, setDims] = useState({ cw: 360, ch: 240, R: 500 });
  const n = items.length;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
  }, []);

  useEffect(() => {
    if (still) return;
    const measure = () => {
      const vw = window.innerWidth;
      // leave room for the heading above and the caption below, even on short laptop windows
      const maxH = Math.max(170, window.innerHeight - 430);
      const ch = Math.round(Math.min(Math.min(vw * 0.78, 600) * 0.66, maxH));
      const cw = Math.round(ch / 0.66);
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
        <h2 id="celebrate-title" className="h2">
          {heading}
        </h2>
        <p className="lead">{lead}</p>
        <div className="car-still-grid">
          {items.map((c) => (
            <div key={c.id}>
              <div className="car-still-art">
                <Art c={c} />
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const { cw, ch, R } = dims;
  const sw = cw / SLICES;
  const C = n * (cw + GAP);

  return (
    <div ref={wrap} className="car" style={{ "--n": n } as React.CSSProperties}>
      <div className="car-stage">
        <div className="car-head wrap">
          <h2 id="celebrate-title" className="h2">
            {heading}
          </h2>
          <p className="lead">{lead}</p>
        </div>

        <div
          className="car-view"
          style={{ perspective: `${Math.round(R * 1.7)}px`, height: `${ch + 90}px` }}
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
