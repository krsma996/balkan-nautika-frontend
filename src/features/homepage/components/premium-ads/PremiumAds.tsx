import { useId } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { CARD_STYLES, DISPLAY, FEATURED, HOMEPAGE_PREMIUM_PLANS, TEXT } from "../models/PremiumAdsModel.types";
import { splitTitle, pricePerDay } from "../../../../utils/premiumPlanFormatters";
import { Engraving } from "./Engraving";





export const PremiumAds = () => {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={`mx-auto max-w-[1556px] px-5 py-20 text-[#222831] sm:px-8 lg:px-12 ${TEXT}`}
    >
      <header className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2
          id={headingId}
          className="text-[clamp(3rem,5.6vw,5.5rem)] font-bold leading-none tracking-[-0.01em]"
        >
          Premium oglasi
        </h2>
        <p className="max-w-[52ch] text-base leading-7 text-[#4B5565] sm:text-lg sm:leading-8 lg:justify-self-end">
          Tri nivoa isticanja — od prve pretrage do vrha liste. Što viši čin, to veća vidljivost
          tvog oglasa.
        </p>
      </header>

      <ul className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[1fr_1fr_1.25fr] lg:gap-6">
        {HOMEPAGE_PREMIUM_PLANS.map((plan, index) => {
          const style = CARD_STYLES[index % CARD_STYLES.length];
          const { label, mark, unit, days } = splitTitle(plan.title);
          const perDay = pricePerDay(plan.price, days);

          return (
            <li
              key={plan.title}
              className={`group relative isolate flex min-h-[27rem] flex-col overflow-hidden rounded-[28px] p-7 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:min-h-[33rem] xl:p-9 ${style.card}`}
            >
              <Engraving className={style.engraving} />

              <h3 className="sr-only">{plan.title}</h3>

              <div className="flex min-h-8 items-center justify-between gap-4">
                <span aria-hidden="true" className="text-lg font-medium leading-8">
                  {label}
                </span>
                {index === FEATURED && (
                  <span className="rounded-full bg-white px-3.5 text-[13px] font-bold leading-8 text-[#22364F]">
                    Najbolji izbor
                  </span>
                )}
              </div>

              <p aria-hidden="true" className={`mt-auto flex items-baseline gap-3 pt-10 font-bold ${DISPLAY}`}>
                <span className={`text-[8.5rem] leading-[0.82] tracking-[-0.02em] tabular-nums xl:text-[11rem] ${style.mark}`}>
                  {mark}
                </span>
                {unit && <span className="text-3xl leading-none xl:text-4xl">{unit}</span>}
              </p>

              <p className={`mt-7 text-base leading-7 xl:text-lg ${style.muted}`}>{plan.desc}</p>

              <div className={`mt-6 flex items-end justify-between gap-4 border-t pt-6 ${style.line}`}>
                <div className="min-h-[4.5rem]">
                  <p className={`text-[2.75rem] font-bold leading-none ${DISPLAY}`}>{plan.price}</p>
                  {perDay && <p className={`mt-2 text-sm leading-5 ${style.muted}`}>{perDay}</p>}
                </div>

                <button
                  type="button"
                  aria-label={`Izaberi: ${plan.title}`}
                  className={`inline-flex h-[54px] shrink-0 items-center gap-3.5 rounded-full pl-6 pr-1.5 text-[15px] font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 ${style.button}`}
                >
                  Izaberi
                  <span className={`flex h-11 w-11 items-center justify-center rounded-full ${style.buttonIcon}`}>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 flex items-center gap-2 text-[15px] font-medium text-[#4B5565]">
        <Check size={17} strokeWidth={2.6} aria-hidden="true" className="shrink-0 text-[#385170]" />
        Bez obaveze, otkaži bilo kada
      </p>
    </section>
  );
};