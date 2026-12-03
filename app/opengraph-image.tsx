import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#05050c",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
          <div style={{ width: 14, height: 48, background: "#1c7234", transform: "skewX(-20deg)" }} />
          <div style={{ width: 14, height: 48, background: "#e9b806", transform: "skewX(-20deg)" }} />
          <div style={{ width: 14, height: 48, background: "#cf0a09", transform: "skewX(-20deg)" }} />
          <span style={{ color: "#f5c451", fontSize: 22, letterSpacing: 4, marginLeft: 12 }}>
            PALAKKAD, KERALA
          </span>
        </div>
        <div style={{ color: "#f3f0ff", fontSize: 78, fontWeight: 500, lineHeight: 0.95 }}>
          DIFORNET
        </div>
        <div style={{ color: "#f3f0ff", opacity: 0.78, fontSize: 30, marginTop: 22, maxWidth: 880 }}>
          Wedding, birthday &amp; gift sites, games and web apps, built in Kerala.
        </div>
      </div>
    ),
    { ...size }
  );
}