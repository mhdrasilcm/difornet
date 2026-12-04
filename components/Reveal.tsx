"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { subscribe } from "@/lib/frame";

/*
 * Reveal timing is decided from the element's box in the shared scroll loop, not with
 * IntersectionObserver: browsers differ on whether a fully clip-path'd element counts as
 * "visible" (Firefox says no, so it would never reveal). getBoundingClientRect ignores clip-path.
 */
const pending = new Set<Element>();
let off: (() => void) | null = null;

function check() {
  const limit = window.innerHeight * 0.92;
  pending.forEach((el) => {
    if (el.getBoundingClientRect().top < limit) {
      el.setAttribute("data-in", "1");
      pending.delete(el);
    }
  });
  if (pending.size === 0 && off) {
    off();
    off = null;
  }
}

function watch(el: Element) {
  pending.add(el);
  off ??= subscribe((_, moved) => {
    if (moved) check();
  });
  check();
}

type Props = {
  as?: "div" | "ul" | "h2" | "h3" | "p" | "li" | "span" | "article" | "details";
  clip?: "left" | "up";
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/** Clip-path reveal: wipes the element in the first time it scrolls into view. */
export function Reveal({ as = "div", clip = "left", delay = 0, className, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    watch(el);
    return () => {
      pending.delete(el);
    };
  }, []);
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      className={className}
      data-clip={clip}
      style={{ "--d": delay } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Headline where every line wipes up in turn. */
export function Lines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={line} className={`line ${className}`}>
          <Reveal as="span" clip="up" delay={i * 0.1} className="line-in">
            {line}
          </Reveal>
        </span>
      ))}
    </>
  );
}
