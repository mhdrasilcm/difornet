"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

let io: IntersectionObserver | null = null;

function observe(el: Element) {
  io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.setAttribute("data-in", "1");
          io?.unobserve(e.target);
        }
      }),
    { threshold: 0, rootMargin: "0px 0px -8% 0px" }
  );
  io.observe(el);
}

type Props = {
  as?: "div" | "ul" | "h2" | "h3" | "p" | "li" | "span" | "article" | "details";
  clip?: "left" | "up" | "circle" | "diag";
  delay?: number;
  className?: string;
  children?: ReactNode;
};

/** Clip-path reveal: wipes the element in the first time it scrolls into view. */
export function Reveal({ as = "div", clip = "left", delay = 0, className, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (ref.current) observe(ref.current);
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
