import Dive from "./Dive";
import { Lines, Reveal } from "./Reveal";
import { steps } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title">
      <div className="wrap section-head">
        <Reveal as="p" className="eyebrow">
          04 · How it works
        </Reveal>
        <h2 id="process-title" className="h2">
          <Lines lines={["Four jumps", "to launch."]} />
        </h2>
      </div>
      <Dive steps={steps} />
    </section>
  );
}
