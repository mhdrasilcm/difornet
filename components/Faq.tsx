import Bubble from "./Bubble";
import { faqs } from "@/lib/data";

/** The questions, as a chat: the visitor asks, we answer in green. */
export default function Faq() {
  return (
    <section id="faq" className="section wrap faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="h2">
        Questions we get asked.
      </h2>
      <div className="chat">
        {faqs.map((f) => (
          <div key={f.question} className="chat-pair">
            <Bubble>{f.question}</Bubble>
            <Bubble side="out">{f.answer}</Bubble>
          </div>
        ))}
      </div>
    </section>
  );
}
