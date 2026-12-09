import Shot from "./Shot";

/**
 * Premium Hero System, in order:
 * 1 monumental type, 2 product cut out over the type, 3 one key light and a grounded shadow,
 * 4 facts pinned to the corners, 5 one glass dock with one action, 6 one living moment.
 */
export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-word">
        <span aria-hidden>DiforNet</span>
        <span className="sr-only">DiforNet: websites, web apps and Android apps from Kerala</span>
      </h1>
      <Shot className="hero-shot" />
      <div className="spec tl">
        <b>Palakkad</b>
        <span>Kerala studio</span>
      </div>
      <div className="spec tr">
        <b>2 days</b>
        <span>to reply, business days</span>
      </div>
      <div className="spec bl">
        <b>3 sites</b>
        <span>Websites, celebrations and games</span>
      </div>
      <div className="spec br">
        <b>0 page builders</b>
        <span>every site written in code</span>
      </div>
      <div className="dock">
        <span className="dock-long">Websites, web apps and Android apps</span>
        <span className="dock-short">Websites and apps</span>
        <a href="#contact" className="btn btn-sm">
          Start a project
        </a>
      </div>
    </section>
  );
}
