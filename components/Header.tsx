"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/lib/data";
import { clamp } from "@/lib/frame";
import { useFrame } from "./useFrame";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <svg viewBox="96 155 311 205" aria-hidden className="logo-mark">
        <polygon points="198,156 255,156 155,359 98,359" fill="#1c7234" />
        <polygon points="273,156 330,156 230,359 173,359" fill="#e9b806" />
        <polygon points="348,156 405,156 306,359 249,359" fill="#cf0a09" />
      </svg>
      <span className="logo-word">DiforNet</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const hdr = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useFrame((_, moved) => {
    if (!moved) return;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
    const dy = y - lastY.current;
    if (Math.abs(dy) > 6) {
      hdr.current?.toggleAttribute("data-hidden", dy > 0 && y > 120 && !open);
      lastY.current = y;
    }
  });

  useEffect(() => {
    const els = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-lock", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.removeAttribute("data-lock");
    };
  }, [open]);

  return (
    <>
      <div ref={bar} className="progress" aria-hidden />
      <header ref={hdr} className="hdr">
        <div className="hdr-bar">
          <a href="#top" aria-label="DiforNet home" onClick={() => setOpen(false)}>
            <Logo />
          </a>
          <nav aria-label="Primary" className="hdr-nav">
            {navLinks.map((l) => (
              <a key={l.id} href={l.href} data-active={active === l.id || undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="btn btn-sm hdr-cta">
            Start a project
          </a>
          <button
            type="button"
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="ic ic-menu" aria-hidden>
              <path d="M4 8h16M4 16h16" />
            </svg>
            <svg viewBox="0 0 24 24" className="ic ic-close" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </header>
      <div id="menu" className="menu" data-open={open || undefined} aria-hidden={!open}>
        <nav aria-label="Mobile" className="menu-nav">
          {navLinks.map((l, i) => (
            <a
              key={l.id}
              href={l.href}
              tabIndex={open ? 0 : -1}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              <small>0{i + 1}</small>
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            tabIndex={open ? 0 : -1}
            className="btn menu-cta"
            onClick={() => setOpen(false)}
          >
            Start a project
          </a>
        </nav>
      </div>
    </>
  );
}
