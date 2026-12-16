"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "./useFrame";
import Bubble from "./Bubble";
import { clamp, smooth, reduceMotion, coverWithHole } from "@/lib/frame";

/**
 * Clip-path reveal. A cream page hides the picture underneath it. Only a thin vertical
 * slit between two big phrases lets it show through, and scrolling widens the slit until
 * the picture fills the screen.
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
  }, []);

  useFrame((_, moved) => {
    const el = wrap.current;
    const cv = cover.current;
    if (still || !el || !cv) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
    const p = clamp(-r.top / (r.height - vh));
    // 1) the cover is closed, nothing shows  2) a thin slit opens  3) the slit widens to the full screen
    const open = smooth(clamp(p / 0.1));
    const q = smooth(clamp((p - 0.08) / 0.62));
    const key = open + q * 7;
    if (key === last.current && !moved) return;
    last.current = key;

    const w = cv.offsetWidth;
    const h = cv.offsetHeight;
    if (q >= 1) {
      cv.style.visibility = "hidden";
    } else {
      cv.style.visibility = "visible";
      const slit = clamp(w * 0.16, 70, 150) * open;
      const hw = slit + (w - slit) * q;
      const hh0 = h * 0.74 * open;
      const hh = hh0 + (h - hh0) * q;
      cv.style.clipPath =
        hw < 2 ? "none" : coverWithHole(w, h, (w - hw) / 2, (h - hh) / 2, hw, hh, 25 * (1 - q) + 2);
    }
    const sc = scene.current;
    if (sc) sc.style.transform = `scale(${(1.12 - 0.12 * q).toFixed(3)})`;
  });

  return (
    <section id="preview" aria-labelledby="preview-title">
      <div ref={wrap} className={`cs ${still ? "cs-still" : ""}`}>
        <div className="cs-stage">
          <div ref={scene} className="cs-scene">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/hss-mundur.png" alt="The HSS Mundur school website, built by DiforNet" />
            <Bubble className="cs-bubble">
              <strong id="preview-title">Every site is written in code.</strong>
              <br />
              No page builder, no template. It loads fast on any phone.{" "}
              <a href="#works" className="link">
                See our work <span aria-hidden>›</span>
              </a>
            </Bubble>
          </div>
          <div ref={cover} className="cs-cover" aria-hidden>
            <span className="cs-word cs-l">
              Built
              <br />
              by hand
            </span>
            <span className="cs-word cs-r">
              for every
              <br />
              screen
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
