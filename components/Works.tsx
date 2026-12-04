import { works } from "@/lib/data";

export default function Works() {
  return (
    <section id="works" className="section wrap" aria-labelledby="works-title">
      <h2 id="works-title" className="h2">
        Sites we have shipped.
      </h2>

      <div className="works">
        {works.map((w) => (
          <article key={w.id} className="work">
            {w.imageUrl ? (
              <div className="work-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.imageUrl} alt={`${w.title} website preview`} loading="lazy" />
              </div>
            ) : null}
            <p className="work-meta">
              {w.category}, {w.year}
            </p>
            <h3 className="work-title">{w.title}</h3>
            <p className="work-text">{w.description}</p>
            <p className="work-text work-out">{w.outcome}</p>
            <p className="work-tags">{w.tags.join(", ")}</p>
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
          Start a project
        </a>
      </p>
    </section>
  );
}
