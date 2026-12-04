"use client";

export default function OfflineActions() {
  return (
    <button type="button" className="btn" onClick={() => window.location.reload()}>
      Try again
    </button>
  );
}
