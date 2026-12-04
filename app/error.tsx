"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="state">
      <p className="type-label">Error 500</p>
      <h1>Something went wrong.</h1>
      <p>An unexpected error happened on our side. You can try again or go back to the home page.</p>
      <div className="prefs-row">
        <button type="button" className="btn" onClick={() => reset()}>
          Try again
        </button>
        <Link href="/" className="btn-ghost">
          Home
        </Link>
      </div>
    </main>
  );
}
