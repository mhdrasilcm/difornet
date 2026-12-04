import { Genie } from "./Genie";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="section wrap" aria-labelledby="services-title">
      <h2 id="services-title" className="h2">
        Five kinds of site we build.
      </h2>
      <p className="lead">
        Scroll and the panels pull toward the edge you are heading to, then snap back when you
        stop.
      </p>

      <div className="stack">
        {services.map((s) => (
          <Genie key={s.id}>
            <article className="pane">
              <h3 className="pane-title">{s.title}</h3>
              <div className="pane-body">
                <p>{s.description}</p>
                <ul className="pane-list">
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <a href="#contact" data-topic={s.topic} className="pane-cta">
                  Ask about this
                </a>
              </div>
            </article>
          </Genie>
        ))}
      </div>
    </section>
  );
}
