import { works } from "@/lib/data";

export default function Works() {
  return (
    <section id="works" className="section wrap" aria-labelledby="works-title">
      <h2 id="works-title" className="h2 center">
        Sites we have shipped.
      </h2>

      <div className="works">
        {works.map((w) => (
          <article key={w.id} className="work">
            {w.imageUrl ? (
              <div className="media work-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.imageUrl} alt={`${w.title} website preview`} loading="lazy" />
              </div>
            ) : null}
            <p className="muted">{w.year ? `${w.category}, ${w.year}` : w.category}</p>
            <h3 className="work-title">{w.title}</h3>
            <p>{w.description}</p>
            <p className="muted">{w.outcome}</p>
            <p className="muted">{w.tags.join(", ")}</p>
            {w.liveUrl ? (
              <a href={w.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
                Visit site <span aria-hidden>›</span>
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
