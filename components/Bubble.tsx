import type { CSSProperties, ReactNode } from "react";

/** A chat bubble, as used in the WhatsApp-style layout. `out` is the green outgoing one. */
export default function Bubble({
  side = "in",
  time,
  className = "",
  style,
  children,
}: {
  side?: "in" | "out";
  time?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div className={`bubble ${side === "out" ? "bubble-out" : ""} ${className}`} style={style}>
      <p>{children}</p>
      {time ? <small>{time}</small> : null}
    </div>
  );
}
