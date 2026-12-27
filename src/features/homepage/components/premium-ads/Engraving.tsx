const ENGRAVING_ANGLES = Array.from({ length: 40 }, (_, index) => index * 4.5);

/** Fina gravura od ukrštenih elipsi, kao zaštitna šara na novčanici. */
export const Engraving = ({ className }: { className: string }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_45%,transparent_72%)] ${className}`}
  >
    <svg
      viewBox="-200 -200 400 400"
      fill="none"
      stroke="currentColor"
      strokeWidth=".7"
      className="absolute -right-32 -top-28 h-[26rem] w-[26rem] transition-transform duration-[1800ms] ease-out group-hover:rotate-[24deg] motion-reduce:transition-none sm:-right-36 sm:h-[30rem] sm:w-[30rem]"
    >
      {ENGRAVING_ANGLES.map((angle) => (
        <ellipse key={angle} rx="192" ry="74" transform={`rotate(${angle})`} />
      ))}
      {ENGRAVING_ANGLES.filter((_, index) => index % 2 === 0).map((angle) => (
        <ellipse key={angle} rx="70" ry="22" transform={`rotate(${angle})`} />
      ))}
    </svg>
  </div>
);