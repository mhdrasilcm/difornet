/** A centred statement between the services and the reveal. */
export default function Say() {
  return (
    <section className="say wrap" aria-labelledby="say-title">
      <h2 id="say-title" className="h2 center">
        Message us. We reply within 2 business days.
      </h2>
      <p className="lead-lg center">
        Tell us what you need on WhatsApp, by email or with the form below.
      </p>
      <p className="center">
        <a href="#contact" className="link">
          Open the form <span aria-hidden>›</span>
        </a>
      </p>
    </section>
  );
}
