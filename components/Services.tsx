import { Genie } from "./Genie";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section wrap" aria-labelledby="services-title">
      <h2 id="services-title" className="h2">
        Five kinds of site we build.
      </h2>

      <div className="stack">
        {services.map((s) => (
          <Genie key={s.id}>
            <article className="pane" data-tone={s.tone}>
              <div className="pane-text">
                <h3 className="pane-title">{s.title}</h3>
                <div className="pane-foot">
                  <p className="pane-desc">{s.description}</p>
                  <p className="pane-meta">{s.deliverables.join(", ")}</p>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="pane-cta">
                      Visit {s.href.replace("https://", "")} ↗
                    </a>
                  ) : (
                    <a href="#contact" data-topic={s.topic} className="pane-cta">
                      Ask about this
                    </a>
                  )}
                </div>
              </div>
              <div className="pane-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt="" loading="lazy" decoding="async" />
              </div>
            </article>
          </Genie>
        ))}
      </div>
    </section>
  );
}
