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

/** Cylinder scroll: the services sit on a 3D drum that rotates as you scroll. */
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
      const h = drum.current?.offsetHeight ?? 360;
      radius.current = h / 2 / Math.tan(Math.PI / n);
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
    const total = r.height - vh;
    if (r.bottom < -vh || r.top > vh * 2) return;
    const p = clamp(-r.top / total);
    const theta = p * (n - 1) * step;
    d.style.transform = `translateZ(${-radius.current}px) rotateX(${theta.toFixed(2)}deg)`;

    let best = 0;
    let bestDist = 999;
    faces.current.forEach((f, i) => {
      if (!f) return;
      const dist = Math.abs((((theta - i * step) % 360) + 540) % 360 - 180);
      f.style.opacity = clamp(1 - dist / 82).toFixed(3);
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
        <div className="cyl-dots" aria-hidden>
          {items.map((s, i) => (
            <span
              key={s.id}
              ref={(el) => {
                dots.current[i] = el;
              }}
            />
          ))}
        </div>
        <p className="cyl-hint" aria-hidden>
          Keep scrolling
        </p>
      </div>
    </div>
  );
}
