"use client";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0b0a14", color: "#f3f0ff", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ minHeight: "100dvh", display: "grid", placeContent: "center", gap: 16, padding: 24, textAlign: "center" }}>
          <h1 style={{ fontSize: 32, margin: 0 }}>Something went wrong.</h1>
          <p style={{ margin: 0, opacity: 0.75 }}>Please try again.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ justifySelf: "center", minHeight: 48, padding: "0 24px", borderRadius: 999, border: 0, fontWeight: 700, background: "#f5c451", color: "#14091a" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
