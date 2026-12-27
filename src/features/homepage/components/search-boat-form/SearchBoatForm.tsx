import type { FormEvent } from "react";
import { useState } from "react";
import { FilterGroup } from "./search-boat-header/FilterGroup";
import { SearchBoatHeader } from "./search-boat-header/SearchBoatHeader";
import { BoatBeam } from "./search-boat-categories/BoatBeam";
import { BoatCondition } from "./search-boat-categories/BoatCondition";
import { BoatFeaturesCheckBox } from "./search-boat-categories/BoatFeaturesCheckBox";
import { BoatFuel } from "./search-boat-categories/BoatFuel";
import { BoatMaterialType } from "./search-boat-categories/BoatMaterialType";
import { BoatModels } from "./search-boat-categories/BoatModels";
import { BoatPrice } from "./search-boat-categories/BoatPrice";
import { BoatRegion } from "./search-boat-categories/BoatRegion";
import { BoatSearchButton } from "./search-boat-categories/BoatSearchButton";
import { BoatType } from "./search-boat-categories/BoatType";
import { BoatYear } from "./search-boat-categories/BoatYear";
import { BoatCountry } from "./search-boat-categories/BoatCountry";

/**
 * Pretraga plovila na početnoj strani.
 * Ovde su samo stanje forme i raspored; izgled headera je u
 * search-boat-header, a pojedinačna polja u search-boat-categories.
 */
export const SearchBoatForm = () => {
  // Tip i model su ovde jer model zavisi od izabranog tipa
  const [boatType, setBoatType] = useState("");
  const [boatModel, setBoatModel] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // spreči osvežavanje stranice
    // TODO: pozvati pretragu na backendu
  };

  const handleTypeChange = (type: string) => {
    setBoatType(type);
    setBoatModel(""); // resetuj model kad se promeni tip
  };

  return (
    <section
      aria-labelledby="boat-search-title"
      className="px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header i forma su jedna kartica */}
        <div
          className="
            overflow-hidden rounded-2xl bg-white
            shadow-[0_1px_2px_rgba(34,40,49,0.05),0_24px_48px_-24px_rgba(34,40,49,0.28)]
            animate-[fadeUp_.7s_ease-out_both]
          "
        >
          <SearchBoatHeader />

          <form className="form-typography" onSubmit={handleSubmit} noValidate>
            <div className="divide-y divide-[#385170]/10">
              {/* Osnovni kriterijumi */}
              <FilterGroup
                id="primary-filters-title"
                title="Osnovni kriterijumi"
                description="Definišite kakvo plovilo tražite. Popunite samo ono što vas zanima."
              >
                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                  <BoatType value={boatType} onChange={handleTypeChange} />
                  <BoatModels
                    boatType={boatType}
                    value={boatModel}
                    onChange={setBoatModel}
                  />
                  <BoatPrice />
                  <BoatFuel />
                </div>
              </FilterGroup>

              {/* Dodatni kriterijumi */}
              <FilterGroup
                id="secondary-filters-title"
                title="Dodatni kriterijumi"
                description="Sužite izbor prema karakteristikama plovila."
              >
                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
                  <BoatYear />
                  <BoatCountry />
                  <BoatRegion />
                  <BoatCondition />
                  <BoatMaterialType />
                  <BoatBeam />
                </div>
              </FilterGroup>

              {/* Kredit */}
              <FilterGroup
                id="features-filters-title"
                title="Kredit"
                description="Pogledajte plovila koja se mogu kupiti na kredit."
              >
                {/* poništava gornju marginu same komponente */}
                <div className="[&>*]:!mt-0">
                  <BoatFeaturesCheckBox />
                </div>
              </FilterGroup>
            </div>

            {/* Dugmići: resetuj i pretraži */}
            <BoatSearchButton />
          </form>
        </div>
      </div>
    </section>
  );
};