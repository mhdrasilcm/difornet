import Bubble from "./Bubble";

/** A centred headline with a loose constellation of chat bubbles. */
export default function Say() {
  return (
    <section className="say wrap" aria-labelledby="say-title">
      <h2 id="say-title" className="h2 center">
        Message us. We reply within 2 business days.
      </h2>
      <div className="say-bubbles" aria-hidden>
        <Bubble className="say-b1" time="09:12">
          Hi DiforNet, can you build our website?
        </Bubble>
        <Bubble side="out" className="say-b2" time="09:14">
          Yes. Tell us what you need.
        </Bubble>
        <Bubble className="say-b3" time="09:15">
          How long does it take?
        </Bubble>
        <Bubble side="out" className="say-b4" time="09:16">
          You will get a plan within 2 business days.
        </Bubble>
      </div>
    </section>
  );
}
