import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <section id="faq" className="section wrap faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="h2">
        Questions we get asked.
      </h2>
      <div className="faq-list">
        {faqs.map((f) => (
          <details key={f.question} className="faq-row">
            <summary>
              <span>{f.question}</span>
              <i aria-hidden />
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
