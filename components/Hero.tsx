import Phone from "./Phone";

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
        <span className="sr-only">DiforNet: websites for weddings, birthdays, gifts and businesses in Kerala</span>
      </h1>
      <Phone className="hero-phone" />
      <div className="spec tl">
        <b>Palakkad</b>
        <span>Kerala, orders from the whole state</span>
      </div>
      <div className="spec tr">
        <b>2 days</b>
        <span>to reply, business days</span>
      </div>
      <div className="spec bl">
        <b>2 languages</b>
        <span>Malayalam and English</span>
      </div>
      <div className="spec br">
        <b>1 link</b>
        <span>opens from WhatsApp</span>
      </div>
      <div className="dock">
        <span className="dock-long">Wedding, birthday and gift sites</span>
        <span className="dock-short">Celebration sites</span>
        <a href="#contact" className="btn btn-sm">
          Start a project
        </a>
      </div>
    </section>
  );
}
