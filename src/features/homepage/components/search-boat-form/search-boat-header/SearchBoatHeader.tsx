import { FleetScene } from "./FleetScene";
import { SearchBoatHighlights } from "./SearchBoatHighlights";

/** Vrh kartice za pretragu: naslov levo, flota desno, prednosti ispod. */
export const SearchBoatHeader = () => (
  <header className="overflow-hidden bg-[#222831]">
    <div
      className="
        grid gap-8 px-5 pt-10
        sm:px-8
        lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:pt-14
      "
    >
      <div className="lg:pb-20">
        <h2
          id="boat-search-title"
          className="
            max-w-xl text-balance
            text-3xl font-bold leading-[1.1] tracking-tight
            text-white
            sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem]
          "
        >
          Pronađite plovilo koje vas vodi dalje.
        </h2>

        <p className="mt-5 max-w-md text-base leading-7 text-[#C9D3E0] lg:text-lg lg:leading-8">
          Od manjih čamaca do luksuznih jahti, pronađite ono što odgovara
          vašim potrebama.
        </p>
      </div>

      <FleetScene />
    </div>

    <SearchBoatHighlights />
  </header>
);