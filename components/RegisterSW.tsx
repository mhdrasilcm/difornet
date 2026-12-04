"use client";

import { useEffect } from "react";

/** Registers a tiny service worker whose only job is to show /offline when the network is down. */
export default function RegisterSW() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
