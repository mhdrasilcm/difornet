import Carousel from "./Carousel";
import { celebrations } from "@/lib/data";

export default function Celebrate() {
  return (
    <section id="celebrate" aria-labelledby="celebrate-title">
      <div className="wrap section-head">
        <h2 id="celebrate-title" className="h2">
          Invites, birthdays and gifts across Kerala.
        </h2>
        <p className="lead">
          From Palakkad to Thiruvananthapuram, share one link with family and friends instead
          of a dozen messages.
        </p>
      </div>
      <Carousel items={celebrations} />
    </section>
  );
}
