import Carousel from "./Carousel";
import { Lines, Reveal } from "./Reveal";
import { celebrations } from "@/lib/data";

export default function Celebrate() {
  return (
    <section id="celebrate" aria-labelledby="celebrate-title">
      <div className="wrap section-head">
        <Reveal as="p" className="eyebrow">
          02 · Celebrations across Kerala
        </Reveal>
        <h2 id="celebrate-title" className="h2">
          <Lines lines={["Invites, birthdays", "and gifts, online."]} />
        </h2>
        <Reveal as="p" delay={0.2} className="lead">
          From Palakkad to Thiruvananthapuram, share one link with family and friends
          instead of a dozen messages.
        </Reveal>
      </div>
      <Carousel items={celebrations} />
    </section>
  );
}
