export default function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title" className="display">
          Websites and apps, built by hand in Kerala.
        </h1>
        <p className="lead-lg">
          DiforNet is a small studio in Palakkad. We write every site in code, with no page
          builder, and reply to every message within 2 business days.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn">
            Start a project
          </a>
          <a href="#works" className="btn-ghost">
            See our work <span aria-hidden>›</span>
          </a>
        </div>
      </div>
      <figure className="hero-media">
        <div className="media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/projects/sulthan-flooring.png" alt="The Sulthan Flooring Experts website, built by DiforNet" />
        </div>
        <figcaption className="muted">Sulthan Flooring Experts, Palakkad. Built by DiforNet.</figcaption>
      </figure>
    </section>
  );
}
