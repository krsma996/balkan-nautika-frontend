import type { ReactNode } from "react";

type FilterGroupProps = {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
};

/**
 * Jedna sekcija filtera: naslov i opis levo, polja (children) desno.
 * Na manjim ekranima naslov ide iznad polja.
 */
export const FilterGroup = ({
  id,
  title,
  description,
  children,
}: FilterGroupProps) => (
  <div
    role="group"
    aria-labelledby={id}
    className="
      grid gap-x-10 gap-y-6
      px-5 py-8
      sm:px-8
      xl:grid-cols-[230px_minmax(0,1fr)]
    "
  >
    <div className="xl:pt-1">
      <h3 id={id} className="text-lg font-bold tracking-tight text-[#222831]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-xs text-sm leading-6 text-[#385170]">
        {description}
      </p>
    </div>

    <div>{children}</div>
  </div>
);