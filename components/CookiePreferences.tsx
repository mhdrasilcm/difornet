"use client";

import { useEffect, useState } from "react";

const KEY = "difornet-cookie-consent";
type Choice = "accepted" | "rejected" | null;

/** Lets visitors change or clear the consent choice they made in the cookie banner. */
export default function CookiePreferences() {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = window.localStorage.getItem(KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(v === "accepted" || v === "rejected" ? v : null);
    setReady(true);
  }, []);

  function save(next: Choice) {
    if (next) window.localStorage.setItem(KEY, next);
    else window.localStorage.removeItem(KEY);
    window.dispatchEvent(new CustomEvent("difornet-cookie-consent", { detail: next }));
    setChoice(next);
  }

  return (
    <div id="preferences" className="prefs">
      <h2>Your cookie preferences</h2>
      <p>
        Essential storage is always on. Optional cookies are{" "}
        <strong>{!ready ? "…" : choice === "accepted" ? "allowed" : choice === "rejected" ? "off" : "not chosen yet"}</strong>.
      </p>
      <div className="prefs-row">
        <button type="button" className="btn btn-sm" onClick={() => save("accepted")}>
          Allow optional cookies
        </button>
        <button type="button" className="btn-ghost btn-sm" onClick={() => save("rejected")}>
          Reject optional cookies
        </button>
        <button type="button" className="btn-ghost btn-sm" onClick={() => save(null)}>
          Clear my choice
        </button>
      </div>
    </div>
  );
}
