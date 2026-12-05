import Carousel from "./Carousel";
import { celebrations } from "@/lib/data";

export default function Celebrate() {
  return (
    <section id="celebrate" aria-labelledby="celebrate-title">
      <Carousel
        items={celebrations}
        heading="Invites, birthdays and gifts across Kerala."
        lead="From Palakkad to Thiruvananthapuram, share one link with family and friends instead of a dozen messages."
      />
    </section>
  );
}
