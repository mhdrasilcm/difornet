import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          background: "#05050c",
        }}
      >
        <div style={{ width: 24, height: 100, background: "#27d3ee", transform: "skewX(-20deg)" }} />
        <div style={{ width: 24, height: 100, background: "#7c5cff", transform: "skewX(-20deg)" }} />
        <div style={{ width: 24, height: 100, background: "#f5c451", transform: "skewX(-20deg)" }} />
      </div>
    ),
    { ...size }
  );
}