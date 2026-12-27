import { useId } from "react";
import type { ReactNode } from "react";
import { Globe3DIcon } from "./TopBoatIcons";

/** Ugao sa britanskom zastavom, za Australiju i Novi Zeland. */
const UNION = (
  <>
    <path d="M0 2l12 10M12 2L0 12" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M6 1v11M0 7h12" stroke="#FFFFFF" strokeWidth="3.4" />
    <path d="M6 1v11M0 7h12" stroke="#D22630" strokeWidth="1.8" />
  </>
);

/** Pojednostavljene zastave, crtane da budu čitljive na 20px. */
const FLAGS: Record<string, ReactNode> = {
  "Sjedinjene Američke Države": (
    <>
      <path d="M0 0h24v24H0z" fill="#FFFFFF" />
      <path d="M0 2.5h24M0 7.5h24M0 12.5h24M0 17.5h24M0 22.5h24" stroke="#C8313E" strokeWidth="2.5" />
      <path d="M0 0h12v11.2H0z" fill="#2B3F73" />
      <path d="M4 4h.01M8 4h.01M6 6.5h.01M10 6.5h.01M4 9h.01M8 9h.01" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  Francuska: (
    <>
      <path d="M0 0h8v24H0z" fill="#21468B" />
      <path d="M8 0h8v24H8z" fill="#FFFFFF" />
      <path d="M16 0h8v24h-8z" fill="#D8313F" />
    </>
  ),
  Nemačka: (
    <>
      <path d="M0 0h24v8H0z" fill="#1B1B1B" />
      <path d="M0 8h24v8H0z" fill="#D8232A" />
      <path d="M0 16h24v8H0z" fill="#F7C600" />
    </>
  ),
  Poljska: (
    <>
      <path d="M0 0h24v12H0z" fill="#FFFFFF" />
      <path d="M0 12h24v12H0z" fill="#D4213D" />
    </>
  ),
  Srbija: (
    <>
      <path d="M0 0h24v8H0z" fill="#C6363C" />
      <path d="M0 8h24v8H0z" fill="#1F4E86" />
      <path d="M0 16h24v8H0z" fill="#FFFFFF" />
      <path d="M6 7h6v5.5q0 3-3 4.5-3-1.5-3-4.5z" fill="#C6363C" stroke="#FFFFFF" strokeWidth=".8" />
      <path d="M7 5.8l.8-1.6L9 5l1.2-.8.8 1.6z" fill="#EDB92E" />
      <path d="M9 8.5v6M7 11.3h4" stroke="#FFFFFF" />
    </>
  ),
  Turska: (
    <>
      <path d="M0 0h24v24H0z" fill="#E11D2A" />
      <circle cx="9.5" cy="12" r="5" fill="#FFFFFF" />
      <circle cx="11" cy="12" r="4" fill="#E11D2A" />
      <path d="M16.5 9.5l.7 1.7 1.9.1-1.5 1.2.5 1.8-1.6-1-1.6 1 .5-1.8-1.5-1.2 1.9-.1z" fill="#FFFFFF" />
    </>
  ),
  Brazil: (
    <>
      <path d="M0 0h24v24H0z" fill="#179B48" />
      <path d="M12 4l10 8-10 8L2 12z" fill="#FCD116" />
      <circle cx="12" cy="12" r="4.2" fill="#26408B" />
      <path d="M8 11.3c3-.6 6 .2 8 2" stroke="#FFFFFF" />
    </>
  ),
  Tajvan: (
    <>
      <path d="M0 0h24v24H0z" fill="#E0202B" />
      <path d="M0 0h13v12H0z" fill="#1B2F8A" />
      <circle cx="7" cy="7" r="3.4" stroke="#FFFFFF" strokeDasharray="1 .78" />
      <circle cx="7" cy="7" r="2.2" fill="#FFFFFF" />
    </>
  ),
  Australija: (
    <>
      <path d="M0 0h24v24H0z" fill="#1E3A7B" />
      {UNION}
      <path d="M6 17.5h.01" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <path d="M17 5h.01M14 11h.01M20.5 10h.01M17 18.5h.01" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  "Novi Zeland": (
    <>
      <path d="M0 0h24v24H0z" fill="#1E3A7B" />
      {UNION}
      <path d="M17 5h.01M14 11h.01M20.5 10h.01M17 18.5h.01" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M17 5h.01M14 11h.01M20.5 10h.01M17 18.5h.01" stroke="#D22630" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ),
};

type CountryFlag3DProps = { country: string; className?: string };

/** Zastava kao staklena kuglica. Za zemlju bez crteža prikazuje globus. */
export const CountryFlag3D = ({ country, className }: CountryFlag3DProps) => {
  const id = useId();
  const flag = FLAGS[country];
  if (!flag) return <Globe3DIcon className={className} />;

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <defs>
        <clipPath id={`${id}ball`}>
          <circle cx="12" cy="12" r="11.5" />
        </clipPath>
        <radialGradient id={`${id}shade`} cx=".36" cy=".28" r=".78">
          <stop stopColor="#FFFFFF" stopOpacity=".5" />
          <stop offset=".38" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset=".62" stopColor="#0F1D33" stopOpacity="0" />
          <stop offset="1" stopColor="#0F1D33" stopOpacity=".5" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id}ball)`}>{flag}</g>
      <circle cx="12" cy="12" r="11.5" fill={`url(#${id}shade)`} />
    </svg>
  );
};