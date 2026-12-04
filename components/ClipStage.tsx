"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import { clamp, smooth, reduceMotion, squirclePolygon } from "@/lib/frame";
import Phone from "./Phone";

/**
 * Clip-path reveal. The scene is hidden under a mask that starts as a thin vertical
 * slit between two big words. Scrolling widens the slit until the scene fills the
 * screen, while the words slide apart.
 */
export default function ClipStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLSpanElement>(null);
  const right = useRef<HTMLSpanElement>(null);
  const last = useRef(-1);
  const [still, setStill] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
  }, []);

  useFrame((_, moved) => {
    const el = wrap.current;
    const pn = panel.current;
    if (still || !el || !pn) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
    const p = clamp(-r.top / (r.height - vh));
    const q = smooth(clamp(p / 0.72));
    if (q === last.current && !moved) return;
    last.current = q;

    const w = pn.offsetWidth;
    const h = pn.offsetHeight;
    const slit = clamp(w * 0.2, 80, 180);
    const k = 1 - q;
    const inner = pn.firstElementChild as HTMLElement | null;
    if (q >= 1) {
      pn.style.clipPath = "none";
      if (inner) inner.style.transform = "";
    } else {
      pn.style.clipPath = squirclePolygon(w, h, k * ((w - slit) / 2), k * h * 0.14, 6 + k * 22);
      if (inner) inner.style.transform = `scale(${(1 + k * 0.1).toFixed(3)})`;
    }
    const out = q * w * 0.34;
    const fade = String(clamp(1 - q * 1.5));
    if (left.current) {
      left.current.style.transform = `translateX(${-out}px)`;
      left.current.style.opacity = fade;
    }
    if (right.current) {
      right.current.style.transform = `translateX(${out}px)`;
      right.current.style.opacity = fade;
    }
  });

  return (
    <section id="preview" aria-labelledby="preview-title">
      <div ref={wrap} className={`cs ${still ? "cs-still" : ""}`}>
        <div className="cs-stage">
          <div className="cs-words" aria-hidden>
            <span ref={left} className="cs-word cs-l">
              One
              <br />
              link
            </span>
            <span ref={right} className="cs-word cs-r">
              every
              <br />
              phone
            </span>
          </div>
          <div ref={panel} className="cs-panel">
            <div className="cs-scene">
              <Phone />
              <div className="cs-copy">
                <h2 id="preview-title" className="cs-h">
                  Guests open it from one WhatsApp link.
                </h2>
                <p className="cs-lead">
                  Guests tap the link in WhatsApp and it opens instantly, with the date, the
                  venue map and your photos.
                </p>
                <a href="#contact" data-topic="wedding" className="btn">
                  Plan my invite
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
