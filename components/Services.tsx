import { Genie } from "./Genie";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section wrap" aria-labelledby="services-title">
      <h2 id="services-title" className="h2 center">
        Four kinds of site we build.
      </h2>

      <div className="stack">
        {services.map((s) => (
          <Genie key={s.id}>
            <article className="pane">
              <div className="media pane-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="pane-text">
                <h3 className="h3">{s.title}</h3>
                <p className="lead-lg">{s.description}</p>
                <p className="muted">{s.deliverables.join(", ")}</p>
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                    Visit {s.href.replace("https://", "")} <span aria-hidden>›</span>
                  </a>
                ) : (
                  <a href="#contact" data-topic={s.topic} className="link">
                    Ask about this <span aria-hidden>›</span>
                  </a>
                )}
              </div>
            </article>
          </Genie>
        ))}
      </div>
    </section>
  );
}
