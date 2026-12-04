import { Genie } from "./Genie";
import { Lines, Reveal } from "./Reveal";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section wrap" aria-labelledby="services-title">
      <Reveal as="p" className="eyebrow">
        01 · What we make
      </Reveal>
      <h2 id="services-title" className="h2">
        <Lines lines={["Five ways", "to go online."]} />
      </h2>
      <Reveal as="p" delay={0.2} className="lead">
        Scroll and the panels pull toward the edge you are heading to, then snap back
        when you stop.
      </Reveal>

      <div className="stack">
        {services.map((s, i) => (
          <Genie key={s.id}>
            <article className="pane" data-tone={i}>
              <span className="pane-num" aria-hidden>
                {s.index}
              </span>
              <h3 className="pane-title">{s.title}</h3>
              <div className="pane-body">
                <p>{s.description}</p>
                <ul className="pane-list">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <a href="#contact" data-topic={s.topic} className="pane-cta">
                  Ask about this <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          </Genie>
        ))}
      </div>
    </section>
  );
}
