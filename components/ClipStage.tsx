"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import Phone from "./Phone";
import { clamp, smooth, reduceMotion, coverWithHole, warp } from "@/lib/frame";

/**
 * Clip-path reveal, like the reference. A plain white page covers the screen and the
 * scene is hidden under it. Only a thin vertical slit lets the scene show through, and
 * scrolling widens the slit until the whole screen is open. The scene is the hyperspace tunnel.
 */
export default function ClipStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const last = useRef(-1);
  const [still, setStill] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStill(reduceMotion());
    return () => {
      warp.focus = 0;
    };
  }, []);

  useFrame((_, moved) => {
    const el = wrap.current;
    const cv = cover.current;
    if (still || !el || !cv) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) {
      warp.focus = 0;
      return;
    }
    const p = clamp(-r.top / (r.height - vh));
    const q = smooth(clamp(p / 0.7));
    warp.focus = q;
    if (q === last.current && !moved) return;
    last.current = q;

    const w = cv.offsetWidth;
    const h = cv.offsetHeight;
    if (q >= 1) {
      cv.style.visibility = "hidden";
    } else {
      cv.style.visibility = "visible";
      const slit = clamp(w * 0.16, 70, 150);
      const hw = slit + (w - slit) * q;
      const hh = h * 0.74 + h * 0.26 * q;
      cv.style.clipPath = coverWithHole(w, h, (w - hw) / 2, (h - hh) / 2, hw, hh, 22 * (1 - q) + 2);
    }
    const sc = scene.current;
    if (sc) sc.style.transform = `scale(${(1.12 - 0.12 * q).toFixed(3)})`;
  });

  return (
    <section id="preview" aria-labelledby="preview-title">
      <div ref={wrap} className={`cs ${still ? "cs-still" : ""}`}>
        <div className="cs-stage">
          <div ref={scene} className="cs-scene">
            <Phone className="cs-phone" />
            <div className="cs-copy">
              <h2 id="preview-title" className="cs-h">
                Guests open it from one WhatsApp link.
              </h2>
              <p className="cs-lead">
                It opens instantly, with the date, the venue map and your photos.
              </p>
              <a href="#contact" data-topic="wedding" className="btn">
                Plan my invite
              </a>
            </div>
          </div>
          <div ref={cover} className="cs-cover" aria-hidden>
            <span className="cs-word cs-l">
              One
              <br />
              link
            </span>
            <span className="cs-word cs-r">
              every
              <br />
              phone
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
