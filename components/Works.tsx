import { Lines, Reveal } from "./Reveal";
import { ScrubClip } from "./ScrubClip";
import { works } from "@/lib/data";

export default function Works() {
  return (
    <section id="works" className="section wrap" aria-labelledby="works-title">
      <Reveal as="p" className="eyebrow">
        05 · Selected works
      </Reveal>
      <h2 id="works-title" className="h2">
        <Lines lines={["Built, shipped,", "and in use."]} />
      </h2>

      <div className="works">
        {works.map((w, i) => (
          <article key={w.id} className="work">
            <ScrubClip variant="iris" zoom={0.22} className={`work-img art-${i % 2}`}>
              {w.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={w.imageUrl} alt={`${w.title} website preview`} loading="lazy" />
              ) : (
                <span aria-hidden>{w.title.slice(0, 2)}</span>
              )}
            </ScrubClip>
            <div className="work-body">
              <p className="work-meta">
                {w.category} · {w.year}
              </p>
              <h3 className="work-title">{w.title}</h3>
              <p className="work-text">{w.description}</p>
              <p className="work-text work-out">{w.outcome}</p>
              <ul className="chips">
                {w.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {w.liveUrl ? (
                <a
                  href={w.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  Visit site ↗
                </a>
              ) : null}
            </div>
          </article>
        ))}
        <ScrubClip variant="iris" className="work work-next">
          <p className="work-meta">Your turn</p>
          <h3 className="work-title">Your celebration, game or business could be next.</h3>
          <a href="#contact" className="btn">
            Start a project
          </a>
        </ScrubClip>
      </div>
    </section>
  );
}
