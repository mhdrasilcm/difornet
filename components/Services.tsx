import Cylinder from "./Cylinder";
import { Lines, Reveal } from "./Reveal";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="wrap section-head">
        <Reveal as="p" className="eyebrow">
          01 · What we make
        </Reveal>
        <h2 id="services-title" className="h2">
          <Lines lines={["Six ways to", "bring it to life."]} />
        </h2>
        <Reveal as="p" delay={0.2} className="lead">
          Scroll to rotate the ring. Every card is something we build.
        </Reveal>
      </div>
      <Cylinder items={services} />
    </section>
  );
}
