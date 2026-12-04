import Link from "next/link";
import type { ReactNode } from "react";

export type LegalSection = { heading: string; body: (string | ReactNode)[]; list?: string[] };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
  children,
}: {
  title: string;
  updated: string;
  intro?: string;
  sections: LegalSection[];
  children?: ReactNode;
}) {
  return (
    <main className="legal">
      <Link href="/" className="legal-back">
        ← Back to DiforNet
      </Link>
      <p className="type-label">Legal</p>
      <h1>{title}</h1>
      <p className="legal-date">Last updated: {updated}</p>
      {intro ? <p>{intro}</p> : null}
      {sections.map((s, i) => (
        <section key={s.heading}>
          <h2>
            {i + 1}. {s.heading}
          </h2>
          {s.body.map((p, j) => (
            <p key={j}>{p}</p>
          ))}
          {s.list ? (
            <ul>
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      {children}
    </main>
  );
}
