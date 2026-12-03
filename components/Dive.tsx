"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import { clamp, reduceMotion, warp } from "@/lib/frame";
import type { Step } from "@/types";

function Card({ s }: { s: Step }) {
  return (
    <>
      <span className="dive-num">{s.index}</span>
      <h3 className="dive-title">{s.title}</h3>
      <p className="dive-text">{s.text}</p>
    </>
  );
}

/** Hyperspace dive: each step flies out of the tunnel toward you as you scroll. */
export default function Dive({ steps }: { steps: Step[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const bar = useRef<HTMLSpanElement>(null);
  const [still, setStill] = useState(false);
  const n = steps.length;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
  }, []);

  useEffect(
    () => () => {
      warp.boost = 0;
    },
    []
  );

  useFrame(() => {
    const el = wrap.current;
    if (still || !el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) {
      warp.boost = 0;
      return;
    }
    const p = clamp(-r.top / (r.height - vh));
    const s = p * (n - 1);
    cards.current.forEach((c, i) => {
      if (!c) return;
      const d = i - s; // >0 still far away, <0 already passed
      const scale = d >= 0 ? Math.pow(1.9, -d) : 1 - d * 0.55;
      const o = d >= 0 ? Math.pow(clamp(1 - d), 2) : clamp(1 + d * 2.2);
      c.style.transform = `translate(-50%,-50%) scale(${scale.toFixed(3)})`;
      c.style.opacity = o.toFixed(3);
      c.style.pointerEvents = Math.abs(d) < 0.4 ? "auto" : "none";
    });
    const frac = s - Math.floor(s);
    const inRun = r.top < vh * 0.4 && r.bottom > vh * 0.6;
    warp.boost = inRun ? 0.45 + 0.55 * Math.sin(Math.PI * frac) : 0.25;
    if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`;
  });

  if (still) {
    return (
      <ol className="dive-list wrap">
        {steps.map((s) => (
          <li key={s.index} className="dive-card dive-card-static">
            <Card s={s} />
          </li>
        ))}
      </ol>
    );
  }

  return (
    <div ref={wrap} className="dive" style={{ "--n": n } as React.CSSProperties}>
      <div className="dive-stage">
        {steps.map((s, i) => (
          <div
            key={s.index}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="dive-card"
          >
            <Card s={s} />
          </div>
        ))}
        <div className="dive-track" aria-hidden>
          <span ref={bar} />
        </div>
      </div>
    </div>
  );
}
