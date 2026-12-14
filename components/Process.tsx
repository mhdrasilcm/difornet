import { steps } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="section wrap process" aria-labelledby="process-title">
      <h2 id="process-title" className="h2">
        From first message to live site in four steps.
      </h2>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.index}>
            <span className="step-n" aria-hidden>
              {i + 1}
            </span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
