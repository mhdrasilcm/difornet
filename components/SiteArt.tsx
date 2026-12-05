import type { ArtKind, Tone } from "@/types";

/** A miniature of a finished site. Sizes are in em, so it scales with its container. */
export default function SiteArt({
  kind,
  tone,
  title,
  sub,
}: {
  kind: ArtKind;
  tone: Tone;
  title: string;
  sub: string;
}) {
  return (
    <div className="sa" data-tone={tone} data-kind={kind} aria-hidden>
      <div className="sa-nav">
        <i className="sa-dot" />
        <i className="sa-ln" />
        <i className="sa-ln" />
      </div>
      {kind === "wedding" && (
        <>
          <span className="sa-ml">ശുഭ വിവാഹം</span>
          <b className="sa-title">{title}</b>
          <span className="sa-small">{sub}</span>
          <div className="sa-count">
            <i>12</i>
            <i>06</i>
            <i>45</i>
          </div>
          <span className="sa-btn">Open map</span>
        </>
      )}
      {kind === "birthday" && (
        <>
          <b className="sa-big">5</b>
          <b className="sa-title">{title}</b>
          <span className="sa-small">{sub}</span>
          <span className="sa-btn">RSVP</span>
          <u />
          <u />
          <u />
          <u />
          <u />
        </>
      )}
      {kind === "gift" && (
        <>
          <span className="sa-gift" />
          <b className="sa-title">{title}</b>
          <span className="sa-small">{sub}</span>
          <span className="sa-btn">Tap to open</span>
        </>
      )}
      {kind === "business" && (
        <>
          <b className="sa-title">{title}</b>
          <i className="sa-bar" />
          <i className="sa-bar sa-short" />
          <div className="sa-cols">
            <i />
            <i />
            <i />
          </div>
        </>
      )}
      {kind === "app" && (
        <>
          <b className="sa-title">{title}</b>
          <div className="sa-rows">
            <i />
            <i />
            <i />
          </div>
          <span className="sa-btn">{sub}</span>
        </>
      )}
    </div>
  );
}
