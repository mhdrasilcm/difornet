/** A real site in a browser window: the product shown in the hero and the slit reveal. */
export default function Shot({ className = "" }: { className?: string }) {
  return (
    <div className={`shot ${className}`} aria-hidden>
      <div className="shot-bar">
        <i />
        <i />
        <i />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/projects/sulthan-flooring.png" alt="" />
    </div>
  );
}
