import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { TOP_BOAT_MODELS } from "../models/TopBoatModels.types";
import type { TopBoatModel } from "../models/TopBoatModels.types";
import { CountryFlag3D } from "./CountryFlag3D";
import { Globe3DIcon, Yacht3DIcon } from "./TopBoatIcons";

export const MAX_TILT = 7;
/** Mora da prati rotateX nagib kompasa u TopBoatIcons.tsx. */
export const COMPASS_PITCH = (48 * Math.PI) / 180;

const COUNTRY_COUNT = new Set(TOP_BOAT_MODELS.map((model) => model.country)).size;

export const STATS = [
  { label: "Proizvođača", value: TOP_BOAT_MODELS.length, Icon: Yacht3DIcon },
  { label: "Zemalja", value: COUNTRY_COUNT, Icon: Globe3DIcon },
];

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Slojevi iza kartice: daju joj pravu debljinu kad se nagne. */
const EDGE_LAYERS = [3, 6, 9, 12];
const WAVE = `M0 8q8-6 16 0${"t16 0".repeat(17)}`;
/** Visina gornjeg dela; dele je pozadina i logo koji lebdi iznad nje. */
const STAGE_HEIGHT = "h-32 sm:h-44";

/** Izobate (linije dubine) kao na pomorskoj karti, drugačije za svaki brend. */
const depthLines = (name: string) => {
  const seed = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const centerX = seed % 2 ? 262 : 18;
  const centerY = 20 + (seed % 5) * 32;

  return Array.from({ length: 11 }, (_, ring) => {
    const radius = 20 + ring * 19;
    const points = Array.from({ length: 60 }, (_, step) => {
      const theta = (step / 60) * Math.PI * 2;
      const wobble =
        1 + 0.13 * Math.sin(theta * 3 + seed) + 0.07 * Math.sin(theta * 5 + seed * 2 + ring * 0.35);
      const x = centerX + Math.cos(theta) * radius * wobble * 1.25;
      const y = centerY + Math.sin(theta) * radius * wobble;
      return `${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    return `M${points.join("L")}z`;
  }).join("");
};

const DEPTH_LINES = new Map(TOP_BOAT_MODELS.map(({ name }) => [name, depthLines(name)]));

type BrandCardProps = {
  model: TopBoatModel;
  onActivate: (card: HTMLElement) => void;
};

export const BrandCard = ({ model, onActivate }: BrandCardProps) => {
  const isDark = model.tone === "dark";

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-x", `${-y * 2 * MAX_TILT}deg`);
    card.style.setProperty("--tilt-y", `${x * 2 * MAX_TILT}deg`);
    card.style.setProperty("--light-x", `${(x + 0.5) * 100}%`);
    card.style.setProperty("--light-y", `${(y + 0.5) * 100}%`);
  };

  const resetTilt = (event: PointerEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <a
      href={model.href ?? "#"}
      onPointerEnter={(event) => onActivate(event.currentTarget)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onFocus={(event) => onActivate(event.currentTarget)}
      className="group block h-full rounded-3xl outline-none [perspective:900px] focus-visible:ring-2 focus-visible:ring-[#385170] focus-visible:ring-offset-4 focus-visible:ring-offset-[#E7EAF5]"
    >
      <div className="relative h-full transition-transform duration-300 ease-out [transform-style:preserve-3d] [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] motion-reduce:transition-none">
        {EDGE_LAYERS.map((depth) => (
          <div
            key={depth}
            aria-hidden="true"
            className={`absolute inset-0 rounded-3xl ${isDark ? "bg-[#05070A]" : "bg-[#9FB0CC]"}`}
            style={{ transform: `translateZ(-${depth}px)` }}
          />
        ))}

        {/* Ivica od 1px: na hover svetlost na njoj prati miša */}
        <div
          className={`relative h-full overflow-hidden rounded-3xl p-px shadow-[0_1px_2px_rgba(17,24,32,0.06),0_18px_36px_-22px_rgba(17,24,32,0.35)] transition-shadow duration-500 group-hover:shadow-[0_2px_4px_rgba(17,24,32,0.08),0_44px_60px_-28px_rgba(17,24,32,0.6)] motion-reduce:transition-none ${
            isDark ? "bg-[#2A323D]" : "bg-[#D3DCEB]"
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(200px_circle_at_var(--light-x,50%)_var(--light-y,50%),#4F86CC,transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div
            className={`relative flex h-full flex-col overflow-hidden rounded-[23px] ${
              isDark ? "bg-[#161A20]" : "bg-white"
            }`}
          >
            {/* Pomorska karta iza logotipa */}
            <div aria-hidden="true" className={`relative shrink-0 ${STAGE_HEIGHT}`}>
              <svg
                viewBox="0 0 280 176"
                preserveAspectRatio="xMidYMid slice"
                fill="none"
                className={`absolute inset-0 h-full w-full transition-transform duration-1000 ease-out [mask-image:radial-gradient(ellipse_62%_48%_at_50%_54%,transparent_62%,black_125%)] group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                  isDark ? "text-[#7FA3D6]/35" : "text-[#385170]/30"
                }`}
              >
                <path d={DEPTH_LINES.get(model.name)} stroke="currentColor" />
              </svg>

              {/* Jahta plovi po površini kad se more podigne */}
              <div className="absolute inset-x-0 -bottom-2 z-10 -translate-x-14 transition-transform duration-[1400ms] ease-out group-hover:translate-x-[calc(100%-3.75rem)] group-focus-visible:translate-x-[calc(100%-3.75rem)] motion-reduce:transition-none">
                <Yacht3DIcon className="h-11 w-11" />
              </div>
            </div>

            <div
              className={`relative z-10 flex flex-1 flex-col border-t px-4 py-4 sm:px-5 ${
                isDark ? "border-white/10" : "border-[#385170]/10"
              }`}
            >
              {/* More: podiže se odozdo i ispuni donji deo */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-y-[calc(100%+1.25rem)] bg-gradient-to-b from-[#3A6299] to-[#14233A] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
              >
                <svg
                  viewBox="0 0 240 16"
                  preserveAspectRatio="none"
                  className="absolute inset-x-0 bottom-full -mb-px h-4 w-full"
                >
                  <path className="tbi-wave" d={`${WAVE}V16H0z`} fill="#3A6299" />
                </svg>
              </div>

              <h3
                className={`relative text-[15px] font-bold leading-5 tracking-[-0.01em] transition-colors duration-300 group-hover:text-white group-focus-visible:text-white sm:text-base ${
                  isDark ? "text-white" : "text-[#222831]"
                }`}
              >
                {model.name}
              </h3>
              <p
                className={`relative mt-2 flex items-center gap-2 text-[13px] leading-[18px] transition-colors duration-300 group-hover:text-[#D5E2F3] group-focus-visible:text-[#D5E2F3] ${
                  isDark ? "text-[#A9B4C6]" : "text-[#5B6678]"
                }`}
              >
                <CountryFlag3D country={model.country} className="h-5 w-5 shrink-0" />
                {model.country}
              </p>
            </div>
          </div>
        </div>

        {/* Logo lebdi iznad kartice. "scale" izjednačava vizuelnu veličinu. */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 flex items-center justify-center px-5 transition-transform duration-500 ease-out group-hover:[transform:translateZ(46px)] motion-reduce:transition-none motion-reduce:group-hover:[transform:none] sm:pt-3 ${STAGE_HEIGHT}`}
        >
          <div className="aspect-[49/18] w-full max-w-[220px] overflow-hidden">
            <img
              src={model.img}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-contain"
              style={{ transform: `scale(${model.scale ?? 1})` }}
            />
          </div>
        </div>

        {/* Dugme sa strelicom, isto ponašanje kao u Activities */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-3 top-3 hidden h-9 w-9 items-center justify-center overflow-hidden rounded-full border transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#385170] group-hover:bg-[#385170] group-hover:text-white group-hover:[transform:translateZ(28px)] group-focus-visible:border-[#385170] group-focus-visible:bg-[#385170] group-focus-visible:text-white motion-reduce:transition-none sm:flex ${
            isDark
              ? "border-white/15 bg-[#161A20] text-white/70"
              : "border-[#385170]/15 bg-white text-[#385170]"
          }`}
        >
          <ArrowUpRight
            size={16}
            className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-7 group-hover:translate-x-7 motion-reduce:transition-none"
          />
          <ArrowUpRight
            size={16}
            className="absolute -translate-x-7 translate-y-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 motion-reduce:transition-none"
          />
        </span>
      </div>
    </a>
  );
};