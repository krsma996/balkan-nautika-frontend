import { Compass, Search, Waves } from "lucide-react";

/** Prednosti sajta. Novu stavku samo dodaj u ovaj niz. */
const highlights = [
  { icon: Search, label: "Jednostavna pretraga" },
  { icon: Compass, label: "Plovila širom Srbije" },
  { icon: Waves, label: "Sve na jednom mestu" },
];

/** Plava traka ("voda") ispod brodova, sa ikonicama i prednostima. */
export const SearchBoatHighlights = () => (
  <ul
    className="
      relative -mt-px flex flex-col gap-3 bg-[#385170]
      px-5 pb-6 pt-4
      sm:flex-row sm:flex-wrap sm:gap-x-10 sm:px-8
    "
  >
    {highlights.map(({ icon: Icon, label }) => (
      <li
        key={label}
        className="flex items-center gap-2.5 text-sm font-medium text-white lg:text-base"
      >
        <Icon
          size={20}
          strokeWidth={1.75}
          className="shrink-0 text-[#E3C68C]"
          aria-hidden="true"
        />
        {label}
      </li>
    ))}
  </ul>
);