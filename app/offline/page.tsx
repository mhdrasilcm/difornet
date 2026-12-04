import type { Metadata } from "next";
import OfflineActions from "./OfflineActions";

export const metadata: Metadata = {
  title: "You are offline",
  robots: { index: false },
};

export default function OfflinePage() {
  return (
    <main className="state">
      <p className="type-label">Offline</p>
      <h1>No connection.</h1>
      <p>Check your internet connection and try again.</p>
      <OfflineActions />
    </main>
  );
}
