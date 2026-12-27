import { useRef, useState } from "react";
import { TOP_BOAT_MODELS } from "../models/TopBoatModels.types";
import { Compass3D } from "./TopBoatIcons";
import { BrandCard, COMPASS_PITCH, STATS } from "./BrandCard";



export const TopBoatModels = () => {
  const compassRef = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState(0);

  /** Okreće iglu najkraćim putem do zadatog ugla. */
  const turnTo = (target: number) =>
    setAngle((current) => current + ((((target - current) % 360) + 540) % 360) - 180);

  const pointTo = (card: HTMLElement) => {
    if (!compassRef.current) return;
    const from = compassRef.current.getBoundingClientRect();
    const to = card.getBoundingClientRect();
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    // Brojčanik je nagnut, pa se vertikala ispravlja za perspektivu.
    turnTo((Math.atan2(dx, -dy / Math.cos(COMPASS_PITCH)) * 180) / Math.PI);
  };

  return (
    <section aria-labelledby="top-boat-models-title" className="mx-auto max-w-[1556px] overflow-x-clip px-5 py-20 sm:px-8 lg:px-12">
      <header className="mb-12 flex items-center justify-between gap-6 md:mb-14">
        <div>
          <h2
            id="top-boat-models-title"
            className="text-3xl font-bold tracking-tight text-[#222831] md:text-5xl"
          >
            Popularni proizvođači
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5565] md:text-lg">
            Izaberite brend i pogledajte plovila iz njegove ponude.
          </p>

          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
            {STATS.map(({ label, value, Icon }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="h-12 w-12 shrink-0" />
                <div className="flex flex-col-reverse">
                  <dt className="text-sm text-[#5B6678]">{label}</dt>
                  <dd className="text-2xl font-bold leading-7 tabular-nums text-[#222831]">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div ref={compassRef} className="hidden shrink-0 sm:block md:mr-6">
          <Compass3D angle={angle} className="w-40 md:w-60" />
        </div>
      </header>

      <ul
        onPointerLeave={() => turnTo(0)}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5"
      >
        {TOP_BOAT_MODELS.map((model) => (
          <li key={model.name} className="last:odd:col-span-2 sm:last:odd:col-span-1">
            <BrandCard model={model} onActivate={pointTo} />
          </li>
        ))}
      </ul>
    </section>
  );
};