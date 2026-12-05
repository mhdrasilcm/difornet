import { Genie } from "./Genie";
import SiteArt from "./SiteArt";
import { services } from "@/lib/data";

const artText: Record<string, [string, string]> = {
  wedding: ["Anjali & Arun", "Muhurtham, 10:30 am"],
  birthday: ["Meera turns five", "Party on Saturday"],
  gift: ["Open your gift", "From Arun, with love"],
  business: ["Flooring for your home", ""],
  app: ["Today", "Add booking"],
};

export default function Services() {
  return (
    <section id="services" className="section wrap" aria-labelledby="services-title">
      <h2 id="services-title" className="h2">
        Five kinds of site we build.
      </h2>
      <p className="lead">
        Scroll and the panels squeeze toward the middle of the screen, then snap back when you
        stop.
      </p>

      <div className="stack">
        {services.map((s) => (
          <Genie key={s.id}>
            <article className="pane">
              <div className="pane-art">
                <SiteArt kind={s.art} tone={s.tone} title={artText[s.art][0]} sub={artText[s.art][1]} />
              </div>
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
