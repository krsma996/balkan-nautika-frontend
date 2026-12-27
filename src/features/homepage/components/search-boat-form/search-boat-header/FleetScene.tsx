import { Dinghy, Sailboat, Speedboat, Yacht } from "./FleetBoats";


const WAVE_MOTION = "animate-[fleet-drift_7s_linear_infinite] motion-reduce:animate-none";


/** Talas koji se ponavlja; pomeraj za jednu dužinu daje beskonačnu petlju. */
const wavePath = (y: number, length: number, height: number) =>
  `M-1600 ${y}q${length / 4} ${-height} ${length / 2} 0` +
  `t${length / 2} 0`.repeat(Math.ceil(6400 / length)) +
  "V266H-1600Z";

/**
 * Animirana scena u headeru. Redosled u SVG-u je redosled po dubini:
 * obala, zadnji talas, brodovi, prednji talasi.
 * Dekorativna je, pa je čitači ekrana preskaču (aria-hidden).
 */
export const FleetScene = () => (
  <svg
    viewBox="0 36 640 228"
    className="
      pointer-events-none block w-full max-w-xl
      self-end justify-self-end overflow-visible
      lg:max-w-none
    "
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    {/* Prelivi koji daju volumen trupu, jedrima i staklima */}
    <defs>
      <linearGradient id="fleet-hull" x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#9FB2CA" />
      </linearGradient>
      <linearGradient id="fleet-sail" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#C3D0E0" />
        <stop offset=".65" stopColor="#FFFFFF" />
      </linearGradient>
      <linearGradient id="fleet-jib" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#8FA6C1" />
        <stop offset="1" stopColor="#D3DDE9" />
      </linearGradient>
      <linearGradient id="fleet-glass" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#7897B7" />
        <stop offset=".6" stopColor="#2F4663" />
      </linearGradient>
    </defs>

    {/* Obala u daljini i zadnji talas */}
    <path
      d="M-1600 250V232C-1300 232-1200 214-960 214S-640 234-400 234S-60 212 160 212S400 226 560 226S800 206 1000 206S1400 228 1600 228V250Z"
      fill="#2B3440"
    />
    <path
      className={WAVE_MOTION}
      style={{ animationDuration: "16s" }}
      d={wavePath(245, 160, 9)}
      fill="#2F4460"
    />

    <Dinghy />
    <Speedboat />
    <Sailboat />
    <Yacht />

    {/* Prednji talasi: preklapaju trup, pa brodovi zaista stoje u vodi */}
    <path
      className={WAVE_MOTION}
      style={{ animationDuration: "11s" }}
      d={wavePath(249, 80, 7)}
      fill="#4A6789"
    />
    <path
      className={WAVE_MOTION}
      style={{ animationDuration: "7s" }}
      d={wavePath(255, 160, 9)}
      fill="#385170"
    />
  </svg>
);