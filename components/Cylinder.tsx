"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import { clamp, reduceMotion } from "@/lib/frame";
import type { Service } from "@/types";

function Face({ s }: { s: Service }) {
  return (
    <div className="cyl-card">
      <div className="cyl-top">
        <span className="cyl-icon" aria-hidden>
          {s.icon}
        </span>
        <span className="cyl-num">{s.index}</span>
      </div>
      <h3 className="cyl-title">{s.title}</h3>
      <p className="cyl-text">{s.description}</p>
      <ul className="chips">
        {s.deliverables.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <a href="#contact" data-topic={s.topic} className="cyl-cta">
        Ask about this <span aria-hidden>→</span>
      </a>
    </div>
  );
}

/**
 * Concave cylinder carousel: the cards stand on the inside wall of a ring and you
 * look at them from the middle. Scrolling spins the ring, so the next card sweeps
 * in from the right, turned toward you.
 */
export default function Cylinder({ items }: { items: Service[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const drum = useRef<HTMLDivElement>(null);
  const faces = useRef<(HTMLDivElement | null)[]>([]);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const radius = useRef(300);
  const active = useRef(-1);
  const [still, setStill] = useState(false);
  const n = items.length;
  const step = 360 / n;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
  }, []);

  useEffect(() => {
    if (still) return;
    const measure = () => {
      const w = drum.current?.offsetWidth ?? 340;
      radius.current = (w / 2 / Math.tan(Math.PI / n)) * 1.04;
      drum.current?.style.setProperty("--r", `${radius.current}px`);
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
    const theta = p * (n - 1) * step;
    d.style.transform = `translateZ(${radius.current}px) rotateY(${theta.toFixed(2)}deg)`;

    let best = 0;
    let bestDist = 999;
    faces.current.forEach((f, i) => {
      if (!f) return;
      const dist = Math.abs((((theta - i * step) % 360) + 540) % 360 - 180);
      f.style.opacity = Math.pow(clamp(1 - dist / 100), 0.9).toFixed(3);
      f.style.pointerEvents = dist < 28 ? "auto" : "none";
      f.toggleAttribute("inert", dist >= 28);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    if (best !== active.current) {
      active.current = best;
      dots.current.forEach((dot, i) => dot?.toggleAttribute("data-on", i === best));
    }
  });

  if (still) {
    return (
      <div className="cyl-list wrap">
        {items.map((s) => (
          <Face key={s.id} s={s} />
        ))}
      </div>
    );
  }

  return (
    <div ref={wrap} className="cyl" style={{ "--n": n } as React.CSSProperties}>
      <div className="cyl-stage">
        <div className="cyl-drum" ref={drum}>
          {items.map((s, i) => (
            <div
              key={s.id}
              ref={(el) => {
                faces.current[i] = el;
              }}
              className="cyl-face"
              style={{ "--i": i } as React.CSSProperties}
            >
              <Face s={s} />
            </div>
          ))}
        </div>
        <div className="cyl-foot" aria-hidden>
          <div className="cyl-dots">
            {items.map((s, i) => (
              <span
                key={s.id}
                ref={(el) => {
                  dots.current[i] = el;
                }}
              />
            ))}
          </div>
          <p>Scroll to rotate</p>
        </div>
      </div>
    </div>
  );
}
