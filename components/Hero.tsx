import { Lines, Reveal } from "./Reveal";

export default function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <Reveal as="p" clip="left" className="eyebrow">
        Palakkad · Kerala · Taking orders across the state
      </Reveal>
      <h1 id="hero-title" className="hero-title">
        <Lines lines={["Make every", "moment a"]} />
        <span className="line">
          <Reveal as="span" clip="up" delay={0.2} className="line-in grad-text">
            website.
          </Reveal>
        </span>
      </h1>
      <Reveal as="p" clip="left" delay={0.35} className="hero-sub">
        Wedding invitations, birthday pages, surprise gift sites and games, designed in
        Kerala and built to open instantly on every phone.
      </Reveal>
      <Reveal delay={0.5} className="hero-actions">
        <a href="#contact" className="btn">
          Plan my celebration
        </a>
        <a href="#services" className="btn btn-ghost">
          Explore services
        </a>
      </Reveal>
      <Reveal as="ul" clip="left" delay={0.6} className="chips hero-chips">
        <li>💍 Wedding</li>
        <li>🎂 Birthday</li>
        <li>🎁 Gift</li>
        <li>🎮 Games</li>
      </Reveal>
      <p className="scroll-hint" aria-hidden>
        <span /> Scroll to warp
      </p>
    </section>
  );
}
