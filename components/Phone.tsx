/** Sample invitation on a phone: the "product" shown in the hero and the slit reveal. */
export default function Phone({ className = "" }: { className?: string }) {
  return (
    <div className={`phone ${className}`} aria-hidden>
      <div className="phone-screen">
        <p className="ph-ml">ശുഭ വിവാഹം</p>
        <p className="ph-names">Your names</p>
        <p className="ph-date">
          Date, time and venue
          <br />
          in Kerala
        </p>
        <div className="ph-count">
          <b>
            12<small>days</small>
          </b>
          <b>
            06<small>hrs</small>
          </b>
          <b>
            45<small>min</small>
          </b>
        </div>
        <span className="ph-btn">Open map</span>
      </div>
    </div>
  );
}
