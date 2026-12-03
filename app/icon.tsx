import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 3,
          background: "#05050c",
          borderRadius: 6,
          padding: 6,
        }}
      >
        <div style={{ width: 4, height: 18, background: "#1c7234", transform: "skewX(-20deg)" }} />
        <div style={{ width: 4, height: 18, background: "#e9b806", transform: "skewX(-20deg)" }} />
        <div style={{ width: 4, height: 18, background: "#cf0a09", transform: "skewX(-20deg)" }} />
      </div>
    ),
    { ...size }
  );
}