"use client";

import { Genie } from "./Genie";
import { ScrubClip } from "./ScrubClip";
import { Lines, Reveal } from "./Reveal";
import { occasions } from "@/lib/data";

export default function Celebrate() {
  return (
    <section id="celebrate" className="celebrate" aria-labelledby="celebrate-title">
      <div className="iris">
        <ScrubClip variant="curtain" className="iris-bg" />
        <div className="wrap section iris-content">
          <Reveal as="p" className="eyebrow">
            02 · Celebrations across Kerala
          </Reveal>
          <h2 id="celebrate-title" className="h2">
            <Lines lines={["Invites, birthdays", "& gifts, online."]} />
          </h2>
          <Reveal as="p" delay={0.2} className="lead">
            From Palakkad to Thiruvananthapuram, share one link with family and friends
            instead of a dozen messages.
          </Reveal>

          <div className="occ-grid">
            {occasions.map((o, i) => (
              <Genie key={o.id} className="occ-wrap">
                <article className="occ">
                  <span className="occ-num" aria-hidden>
                    0{i + 1}
                  </span>
                  <div className="occ-main">
                    <span className="occ-icon" aria-hidden>
                      {o.icon}
                    </span>
                    <h3 className="occ-title">{o.title}</h3>
                    <p className="occ-tag">{o.tagline}</p>
                    <a href="#contact" data-topic={o.topic} className="btn btn-ghost">
                      Order a {o.title.toLowerCase()} site
                    </a>
                  </div>
                  <ul className="ticks occ-side">
                    {o.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </article>
              </Genie>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
