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
            <p className="work-meta">
              {w.category} · {w.year}
            </p>
            <h3 className="work-title">{w.title}</h3>
            <p className="work-text">{w.description}</p>
            <p className="work-text work-out">{w.outcome}</p>
            <p className="work-tags">{w.tags.join(" · ")}</p>
            {w.liveUrl ? (
              <a href={w.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
                Visit site ↗
              </a>
            ) : null}
          </article>
        ))}
      </div>
      <p className="works-next">
        Your project could be next.{" "}
        <a href="#contact" className="link">
          Start a project →
        </a>
      </p>
    </section>
  );
}
