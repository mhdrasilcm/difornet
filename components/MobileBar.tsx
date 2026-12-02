"use client";

import { useEffect, useState } from "react";

/** Sticky "Start a project" bar for phones; hides while the contact form is on screen. */
export default function MobileBar() {
  const [contact, setContact] = useState(false);
  const [hero, setHero] = useState(true);
  useEffect(() => {
    const watch = (sel: string, set: (v: boolean) => void, t: number) => {
      const el = document.querySelector(sel);
      if (!el) return () => {};
      const io = new IntersectionObserver(([e]) => set(e.isIntersecting), { threshold: t });
      io.observe(el);
      return () => io.disconnect();
    };
    const a = watch("#contact", setContact, 0.15);
    const b = watch(".hero", setHero, 0.6);
    return () => {
      a();
      b();
    };
  }, []);
  return (
    <div className="mobile-cta-bar" data-hide={contact || hero || undefined}>
      <a href="#contact" className="btn btn-block">
        Start a project
      </a>
    </div>
  );
}
