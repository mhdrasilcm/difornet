import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Back soon",
  robots: { index: false },
};

export default function MaintenancePage() {
  return (
    <main className="state">
      <h1>We&rsquo;ll be right back.</h1>
      <p>DiforNet is being updated. Please check again in a little while.</p>
    </main>
  );
}
