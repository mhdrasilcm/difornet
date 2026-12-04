import Dive from "./Dive";
import { steps } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title">
      <div className="wrap section-head">
        <h2 id="process-title" className="h2">
          From first message to live site in four steps.
        </h2>
      </div>
      <Dive steps={steps} />
    </section>
  );
}
