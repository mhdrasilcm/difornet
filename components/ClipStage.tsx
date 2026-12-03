"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import { clamp, smooth, reduceMotion, squirclePolygon } from "@/lib/frame";

/**
 * Scroll-linked clip-path reveal. A small squircle window in the middle of the
 * screen grows to fill it while the scene inside settles into place.
 */
export default function ClipStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  const [still, setStill] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
  }, []);

  useFrame(() => {
    const el = wrap.current;
    const pn = panel.current;
    if (still || !el || !pn) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < 0 || r.top > vh) return;
    const p = clamp(-r.top / (r.height - vh));
    // start opening as the stage first touches the screen, finish before it unpins
    const q = smooth(clamp((p + 0.35) / 0.8));
    if (q === last.current) return;
    last.current = q;

    const w = pn.offsetWidth;
    const h = pn.offsetHeight;
    const inner = pn.firstElementChild as HTMLElement | null;
    const t = smooth(clamp((q - 0.3) / 0.7));
    const c = copy.current;
    const ph = phone.current;
    if (q >= 1) {
      pn.style.clipPath = "none";
      if (inner) inner.style.transform = "";
      if (c) {
        c.style.opacity = "";
        c.style.transform = "";
      }
      if (ph) ph.style.transform = "";
      return;
    }
    if (c) {
      c.style.opacity = t.toFixed(3);
      c.style.transform = `translateY(${((1 - t) * 36).toFixed(1)}px)`;
    }
    if (ph) ph.style.transform = `translateY(${((1 - t) * 90).toFixed(1)}px) rotate(${(4 - (1 - t) * 8).toFixed(2)}deg)`;
    const k = 1 - q;
    pn.style.clipPath = squirclePolygon(w, h, k * w * 0.16, k * h * 0.2, 8 + k * Math.min(w, h) * 0.14);
    if (inner) inner.style.transform = `scale(${(1 + k * 0.14).toFixed(3)})`;
  });

  return (
    <section id="preview" aria-labelledby="preview-title">
      <div ref={wrap} className={`cs ${still ? "cs-still" : ""}`}>
        <div className="cs-stage">
          <div ref={panel} className="cs-panel">
            <div className="cs-inner">
              <div ref={copy} className="cs-copy">
                <p className="eyebrow">03 · Preview</p>
                <h2 id="preview-title" className="h2">
                  Your invite. One link. Every phone.
                </h2>
                <p className="lead cs-lead">
                  Guests tap the link in WhatsApp and it opens instantly, with the date, the
                  venue map and your photos.
                </p>
                <a href="#contact" data-topic="wedding" className="btn">
                  Plan my invite
                </a>
              </div>
              <div ref={phone} className="phone" aria-hidden>
                <div className="phone-screen">
                  <p className="ph-ml">ശുഭ വിവാഹം</p>
                  <p className="ph-names">Your names</p>
                  <p className="ph-date">Date · Time · Venue, Kerala</p>
                  <div className="ph-count">
                    <b>12<small>days</small></b>
                    <b>06<small>hrs</small></b>
                    <b>45<small>min</small></b>
                  </div>
                  <span className="ph-btn">Open map</span>
                  <span className="ph-btn ph-alt">RSVP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
