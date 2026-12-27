import { useId } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ArrowUp, Plus } from "lucide-react";
import { FooterQuickLinks } from "./FooterQuickLinks";
import { FooterQuickSearch } from "./FooterQuickSearch";
import {FOOTER_QUICK_LINKS,FOOTER_QUICK_SEARCH,SOCIAL_MEDIA_LINKS,MEDITERRANEAN_SEAS,FOOTER_BOAT_TYPES} from "../models/FooterModel.types";

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#222831]";

const scrollToTop = () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
};

export const Footer = () => {
  const emailId = useId();

  return (
    <footer className="mt-16 w-full bg-[#222831] text-[#C3CDDB]">
      {/* Ista širina i isti padding kao Activities */}
      <div className="mx-auto max-w-[1556px] px-5 sm:px-8 lg:px-12">
        {/* Brend i poziv za postavljanje oglasa */}
        <div className="flex flex-col gap-8 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <a
              href="/"
              aria-label="NAUTIKA OGLASI - Početna"
              className={`group inline-flex items-center gap-3.5 rounded-lg ${FOCUS_RING}`}
            >
              <svg
                viewBox="0 0 64 64"
                className="h-12 w-12 shrink-0"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M32 3L59 32L32 61L5 32L32 3Z" stroke="#7897B7" strokeWidth="1.5" />
                <path
                  d="M19 44V20L45 44V20"
                  stroke="#E7EAF6"
                  strokeWidth="3.5"
                  strokeLinecap="square"
                  strokeLinejoin="round"
                />
                <path d="M32 3V11" stroke="#8BA7C5" strokeWidth="2" />
                <circle cx="32" cy="3" r="2" fill="#8BA7C5" />
              </svg>

              <span className="flex items-center whitespace-nowrap font-[Roboto_Condensed] text-[23px] font-bold leading-none tracking-[0.045em] sm:text-[26px]">
                <span className="text-white">NAUTIKA</span>
                <span className="ml-2 font-medium tracking-[0.07em] text-[#8BA7C5] transition-colors duration-300 group-hover:text-[#B4C9DF]">
                  OGLASI
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-[62ch] text-[15px] leading-7">
              Specijalizovano mesto za kupovinu i prodaju plovila, nautičke opreme i usluga. Sve za
              vaš svet nautike, na jednom mestu.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="text-[15px] font-semibold text-white">Prodajete plovilo ili opremu?</p>
            <a
              href="#"
              className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-white pl-5 pr-6 text-sm font-extrabold text-[#222831] transition-colors duration-200 hover:bg-[#D5E2F3] sm:self-auto ${FOCUS_RING}`}
            >
              <Plus size={18} strokeWidth={2.4} aria-hidden="true" />
              Postavite oglas
            </a>
          </div>
        </div>

               {/* Tri kolone linkova i prijava na vesti */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-t border-white/15 py-12 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_1.5fr] lg:gap-x-12">
          <div className="space-y-10">
            {FOOTER_QUICK_LINKS.map((group) => (
              <FooterQuickLinks key={group.id} {...group} />
            ))}
          </div>

          <div className="space-y-10">
            {FOOTER_QUICK_SEARCH.map((group) => (
              <FooterQuickSearch key={group.id} {...group} />
            ))}
          </div>

          {/* Na telefonu ide celom širinom, u dve kolone */}
          <div className="col-span-2 space-y-10 sm:col-span-1 max-sm:[&_ul]:columns-2 max-sm:[&_ul]:gap-x-8">
            {FOOTER_BOAT_TYPES.map((group) => (
              <FooterQuickSearch key={group.id} {...group} />
            ))}
          </div>

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h3 className="text-lg font-extrabold tracking-[-0.02em] text-white">
              Prijava na vesti
            </h3>
            <p className="mt-5 max-w-[42ch] text-[15px] leading-7">
              Budite obavešteni o novim oglasima i novostima sa platforme.
            </p>

            <form className="mt-5 flex w-full max-w-md rounded-full border border-white/25 bg-white/5 p-1 transition-colors duration-200 focus-within:border-[#8BA7C5] focus-within:bg-white/10">
              <label htmlFor={emailId} className="sr-only">
                Email adresa
              </label>
              <input
                id={emailId}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Unesite email"
                required
                className="h-10 min-w-0 flex-1 rounded-full bg-transparent px-4 text-[15px] text-white placeholder:text-[#A3AFBF] focus:outline-none"
              />
              <button
                type="submit"
                className={`h-10 shrink-0 rounded-full bg-[#385170] px-5 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#496888] ${FOCUS_RING}`}
              >
                Prijavi se
              </button>
            </form>
          </div>
        </div>
                    {/* Plovila po morima */}
        <nav aria-labelledby="footer-seas" className="border-t border-white/15 py-12">
          <h3
            id="footer-seas"
            className="text-lg font-extrabold tracking-[-0.02em] text-white"
          >
            Plovila širom Mediterana
          </h3>
          <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-3 xl:grid-cols-6">
            {MEDITERRANEAN_SEAS.map(({ label, ports, href }) => (
              <li key={label}>
                <a href={href} className={`group block rounded-sm ${FOCUS_RING}`}>
                  <span className="block text-[15px] font-bold leading-6 text-white decoration-[#8BA7C5] decoration-2 underline-offset-[6px] group-hover:underline">
                    {label}
                  </span>
                  <span className="mt-1.5 block text-sm leading-6 text-[#A3AFBF] transition-colors duration-200 group-hover:text-[#C3CDDB]">
                    {ports}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {/* Mreže i povratak na vrh */}
        <div className="flex items-center justify-between gap-6 border-t border-white/15 py-6">
          <ul className="-ml-3 flex flex-wrap">
            {SOCIAL_MEDIA_LINKS.map(({ id, icon, label }) => (
              <li key={id}>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-[#C3CDDB] transition-colors duration-200 hover:bg-white/10 hover:text-white ${FOCUS_RING}`}
                >
                  <FontAwesomeIcon icon={icon} className="text-lg" />
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={scrollToTop}
            className={`group inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full text-sm font-semibold text-white ${FOCUS_RING}`}
          >
            <span className="max-sm:sr-only">Nazad na vrh</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-colors duration-200 group-hover:border-white group-hover:bg-white group-hover:text-[#222831]">
              <ArrowUp size={17} aria-hidden="true" />
            </span>
          </button>
        </div>

        {/* Prava */}
        <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-[13px] leading-6 text-[#A3AFBF] lg:flex-row lg:justify-between lg:gap-12">
          <p className="shrink-0">
            © {new Date().getFullYear()} Nautika Oglasi. Sva prava zadržana.
          </p>
          <p className="max-w-[100ch] lg:text-right">
            Zabranjeno je kopiranje, distribucija ili bilo kakvo korišćenje sadržaja sajta bez
            izričite dozvole vlasnika. Sadržaj je namenjen isključivo ličnoj upotrebi posetilaca.
          </p>
        </div>
      </div>
    </footer>
  );
};