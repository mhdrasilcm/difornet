import { Lines, Reveal } from "./Reveal";
import { faqs } from "@/lib/data";

export default function Faq() {
  return (
    <section id="faq" className="section wrap faq" aria-labelledby="faq-title">
      <div>
        <Reveal as="p" className="eyebrow">
          05 · Questions
        </Reveal>
        <h2 id="faq-title" className="h2">
          <Lines lines={["Good to", "know."]} />
        </h2>
      </div>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <Reveal key={f.question} as="details" delay={i * 0.04} className="faq-row">
            <summary>
              <span>{f.question}</span>
              <i aria-hidden />
            </summary>
            <p>{f.answer}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
