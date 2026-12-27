import { useId } from "react";
import type { PointerEvent } from "react";

type IconProps = { className?: string };

/** Animacije su ovde da ne bi morao da se dira globalni CSS. */
const MOTION_CSS = `
@keyframes tbi-bob { 0%,100% { transform: translateY(0) rotate(-3deg) } 50% { transform: translateY(-2px) rotate(3deg) } }
@keyframes tbi-slide { to { transform: translateX(-64px) } }
@keyframes tbi-wave { to { transform: translateX(-32px) } }
@keyframes tbi-float { 0%,100% { transform: translateY(0) rotate(-8deg) } 50% { transform: translateY(-10px) rotate(8deg) } }
@keyframes tbi-turn { 0%,100% { transform: rotateY(-42deg) } 50% { transform: rotateY(42deg) } }
@keyframes tbi-ripple { 0% { transform: translateZ(-4px) scale(.96); opacity: .55 } 100% { transform: translateZ(-4px) scale(1.4); opacity: 0 } }
.tbi-bob { animation: tbi-bob 4s ease-in-out infinite; transform-origin: 32px 48px }
.tbi-slide { animation: tbi-slide 14s linear infinite }
.tbi-wave { animation: tbi-wave 3.5s linear infinite }
.tbi-float { animation: tbi-float 6s ease-in-out infinite }
.tbi-turn { animation: tbi-turn 7s ease-in-out infinite }
.tbi-ripple { opacity: 0; animation: tbi-ripple 4.5s ease-out infinite }
@media (prefers-reduced-motion: reduce) {
  .tbi-bob, .tbi-slide, .tbi-wave, .tbi-float, .tbi-turn, .tbi-ripple { animation: none }
}
`;

/** 3D jahta koja se ljulja na talasima. */
export const Yacht3DIcon = ({ className }: IconProps) => {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <style>{MOTION_CSS}</style>
      <defs>
        <linearGradient id={`${id}hull`} x1="8" y1="34" x2="40" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6E93C4" />
          <stop offset="1" stopColor="#22395C" />
        </linearGradient>
        <linearGradient id={`${id}deck`} x1="16" y1="14" x2="36" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#B9C6DB" />
        </linearGradient>
        <linearGradient id={`${id}glass`} x1="18" y1="22" x2="40" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C6C99" />
          <stop offset="1" stopColor="#16243A" />
        </linearGradient>
        <linearGradient id={`${id}wave`} x1="0" y1="48" x2="0" y2="62" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8FC3EA" />
          <stop offset="1" stopColor="#3F6FA8" />
        </linearGradient>
        <clipPath id={`${id}sea`}>
          <ellipse cx="32" cy="50" rx="30" ry="11" />
        </clipPath>
      </defs>

      <g className="tbi-bob">
        <path d="M27 17V6" stroke="#64799A" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M27.5 6l9 3-9 3z" fill="#F0673F" />
        <path d="M20 17h15l7 9H17z" fill={`url(#${id}deck)`} />
        <path d="M22 20h12l3.5 5H20.5z" fill={`url(#${id}glass)`} />
        <path d="M13 26h32l8 10H9z" fill={`url(#${id}deck)`} />
        <path d="M16 29h27l3.8 5H14.5z" fill={`url(#${id}glass)`} />
        <path d="M18 29h7l-3 5h-5.5z" fill="#FFFFFF" opacity=".3" />
        <path d="M4 36h57c-3 9-9 17-17 19H15C9 52 5 45 4 36z" fill={`url(#${id}hull)`} />
        <path d="M4 36h57l-1.3 3.5H4.6z" fill="#FFFFFF" />
      </g>

      <g clipPath={`url(#${id}sea)`}>
        <path
          className="tbi-wave"
          d="M0 50q8-5 16 0t16 0 16 0 16 0 16 0 16 0V64H0z"
          fill={`url(#${id}wave)`}
        />
        <path
          className="tbi-wave"
          d="M0 50q8-5 16 0t16 0 16 0 16 0 16 0 16 0"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          opacity=".8"
        />
      </g>
    </svg>
  );
};

const LAND =
  "M4 16c5-5 13-5 16-1 2 4-3 6-4 10s-6 4-8 0-7-5-4-9zM17 33c5-1 9 2 8 7s-5 10-8 9-2-6-3-9 0-6 3-7zM36 14c6-4 17-3 20 2s-3 7-7 7-4 5-8 4-9-9-5-13zM42 29c5-2 9 1 8 6s-4 9-7 8-3-5-4-8 0-5 3-6z";

/** 3D globus koji se okreće: kontinenti klize ispod sfernog senčenja. */
export const Globe3DIcon = ({ className }: IconProps) => {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <style>{MOTION_CSS}</style>
      <defs>
        <radialGradient id={`${id}sea`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(23 19) scale(40)">
          <stop stopColor="#8DB6E6" />
          <stop offset=".5" stopColor="#4A76AE" />
          <stop offset="1" stopColor="#274A78" />
        </radialGradient>
        <radialGradient id={`${id}shade`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(24 20) scale(36)">
          <stop offset=".45" stopColor="#0F1D33" stopOpacity="0" />
          <stop offset="1" stopColor="#0F1D33" stopOpacity=".75" />
        </radialGradient>
        <radialGradient id={`${id}shine`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(22 17) scale(12 8)">
          <stop stopColor="#FFFFFF" stopOpacity=".85" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}ball`}>
          <circle cx="32" cy="30" r="24" />
        </clipPath>
      </defs>
      <ellipse cx="32" cy="59" rx="16" ry="3" fill="#222831" opacity=".16" />
      <g clipPath={`url(#${id}ball)`}>
        <rect x="8" y="6" width="48" height="48" fill={`url(#${id}sea)`} />
        <g transform="rotate(-14 32 30)">
          <g className="tbi-slide" fill="#F3F6FB">
            <path d={LAND} />
            <path d={LAND} transform="translate(64 0)" />
          </g>
        </g>
        <circle cx="32" cy="30" r="24" fill={`url(#${id}shade)`} />
      </g>
      <ellipse cx="22" cy="17" rx="12" ry="8" fill={`url(#${id}shine)`} />
    </svg>
  );
};

const ANCHOR_LAYERS = Array.from({ length: 9 }, (_, i) => i);

/** 3D sidro: naslagani slojevi mu daju pravu debljinu dok se okreće. */
export const Anchor3DIcon = ({ className = "" }: IconProps) => (
  <div className={`relative aspect-square [perspective:400px] ${className}`} aria-hidden="true">
    <style>{MOTION_CSS}</style>
    <div className="tbi-turn absolute inset-0 [transform-style:preserve-3d]">
      {ANCHOR_LAYERS.map((layer) => {
        const isFace = layer === 0 || layer === ANCHOR_LAYERS.length - 1;
        return (
          <svg
            key={layer}
            viewBox="0 0 64 64"
            fill="none"
            stroke={isFace ? "#7E9CC6" : "#2B4468"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute inset-0 h-full w-full"
            style={{ transform: `translateZ(${layer - 4}px)` }}
          >
            <circle cx="32" cy="12" r="6" />
            <path d="M32 18v38M22 26h20M10 38c1 11 10 18 22 18s21-7 22-18M5 43l5-6 6 5M59 43l-5-6-6 5" />
          </svg>
        );
      })}
    </div>
  </div>
);

/** 3D pojas za spasavanje koji pluta. */
export const Lifebuoy3DIcon = ({ className = "" }: IconProps) => {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" className={`tbi-float ${className}`} fill="none" aria-hidden="true">
      <style>{MOTION_CSS}</style>
      <defs>
        {/* Svetla sredina i tamne ivice prstena daju utisak torusa. */}
        <radialGradient id={`${id}tube`} cx="32" cy="32" r="28" gradientUnits="userSpaceOnUse">
          <stop offset=".46" stopColor="#16243A" stopOpacity=".55" />
          <stop offset=".66" stopColor="#FFFFFF" stopOpacity=".35" />
          <stop offset=".8" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#16243A" stopOpacity=".5" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="20.5" stroke="#FFFFFF" strokeWidth="15" />
      <circle
        cx="32"
        cy="32"
        r="20.5"
        stroke="#F0673F"
        strokeWidth="15"
        strokeDasharray="16.1 16.1"
        strokeDashoffset="8"
      />
      <circle cx="32" cy="32" r="20.5" stroke={`url(#${id}tube)`} strokeWidth="15" />
      <path d="M14 22c3-6 8-9 14-10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity=".75" />
    </svg>
  );
};

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);
const RIM_LAYERS = Array.from({ length: 12 }, (_, i) => i);
const ROSE_ANGLES = [45, 135, 225, 315, 0, 90, 180, 270];
const MAX_LEAN = 10;

type CompassProps = {
  /** Ugao igle u stepenima, 0 = sever. */
  angle: number;
  className?: string;
};

/**
 * 3D kompas od pravih CSS 3D slojeva: debeo obod, ruža vetrova, izdignuta
 * slova (S, I, J, Z), igla koja lebdi i staklo iznad. Naginje se za mišem.
 */
export const Compass3D = ({ angle, className = "" }: CompassProps) => {
  const id = useId();
  const needleMotion =
    "absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.34,1.4,0.64,1)] motion-reduce:transition-none";

  const lean = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--lean-x", `${-y * 2 * MAX_LEAN}deg`);
    event.currentTarget.style.setProperty("--lean-y", `${x * 2 * MAX_LEAN}deg`);
  };

  const straighten = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--lean-x", "0deg");
    event.currentTarget.style.setProperty("--lean-y", "0deg");
  };

  return (
    <div
      onPointerMove={lean}
      onPointerLeave={straighten}
      className={`relative aspect-square [perspective:900px] ${className}`}
      aria-hidden="true"
    >
      <style>{MOTION_CSS}</style>
      <div className="absolute inset-x-[4%] bottom-[6%] h-[38%] rounded-[50%] bg-[#222831]/30 blur-xl" />

      <div className="absolute inset-0 transition-transform duration-300 ease-out [transform-style:preserve-3d] [transform:rotateX(calc(48deg_+_var(--lean-x,0deg)))_rotateY(var(--lean-y,0deg))] motion-reduce:transition-none">
        {/* Talasi koji se šire po vodi */}
        {[0, 1.5, 3].map((delay) => (
          <div
            key={delay}
            className="tbi-ripple absolute inset-0 rounded-full border-2 border-[#5E84B8]"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}

        {RIM_LAYERS.map((layer) => (
          <div
            key={layer}
            className="absolute inset-0 rounded-full"
            style={{
              transform: `translateZ(${layer * 1.5}px)`,
              background: "linear-gradient(90deg, #0F1720, #4A5F7F 28%, #8FA6C6 48%, #35475F 70%, #0F1720)",
            }}
          />
        ))}

        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full [transform:translateZ(18px)]">
          <defs>
            <linearGradient id={`${id}bezel`} x1="30" y1="10" x2="170" y2="190" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset=".35" stopColor="#A9B8CE" />
              <stop offset=".6" stopColor="#EDF1F8" />
              <stop offset="1" stopColor="#64799A" />
            </linearGradient>
            <radialGradient id={`${id}dial`} cx=".5" cy=".35" r=".7">
              <stop stopColor="#3F5D88" />
              <stop offset="1" stopColor="#16202E" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="100" fill={`url(#${id}bezel)`} />
          <circle cx="100" cy="100" r="88" fill="#0F1720" />
          <circle cx="100" cy="102" r="86" fill={`url(#${id}dial)`} />
          {TICKS.map((deg) => (
            <line
              key={deg}
              x1="100"
              x2="100"
              y1="19"
              y2={deg % 30 === 0 ? 29 : 24}
              stroke="#FFFFFF"
              strokeOpacity={deg % 30 === 0 ? 0.9 : 0.4}
              strokeWidth={deg % 30 === 0 ? 1.8 : 1}
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          {/* Ruža vetrova: svaki krak ima svetlu i tamnu stranu */}
          {ROSE_ANGLES.map((deg) => {
            const tip = deg % 90 === 0 ? 56 : 70;
            return (
              <g key={deg} transform={`rotate(${deg} 100 100)`} opacity=".55">
                <path d={`M100 ${tip}V100L92 92z`} fill="#A9C1E2" />
                <path d={`M100 ${tip}V100L108 92z`} fill="#5478A8" />
              </g>
            );
          })}
        </svg>

        {/* Izdignuta slova: tamni sloj ispod je njihova senka */}
        {[
          { z: 20, color: "#0B121B" },
          { z: 26, color: "#FFFFFF" },
        ].map(({ z, color }) => (
          <svg
            key={z}
            viewBox="0 0 200 200"
            className="absolute inset-0 h-full w-full"
            style={{ transform: `translateZ(${z}px)` }}
          >
            <g fill={color} fontSize="18" fontWeight="700" textAnchor="middle" dominantBaseline="central">
              <text x="100" y="43">S</text>
              <text x="158" y="101">I</text>
              <text x="100" y="159">J</text>
              <text x="42" y="101">Z</text>
            </g>
          </svg>
        ))}

        <div className="absolute inset-0 [transform:translateZ(21px)]">
          <div className={needleMotion} style={{ transform: `rotate(${angle}deg)` }}>
            <svg viewBox="0 0 200 200" className="h-full w-full opacity-40 blur-[2px]">
              <path d="M100 30l11 70-11 70-11-70z" fill="#000000" />
            </svg>
          </div>
        </div>

        <div className="absolute inset-0 [transform:translateZ(34px)]">
          <div className={needleMotion} style={{ transform: `rotate(${angle}deg)` }}>
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <path d="M100 28v72H88z" fill="#FF8A66" />
              <path d="M100 28v72h12z" fill="#D9481F" />
              <path d="M100 172v-72H88z" fill="#FFFFFF" />
              <path d="M100 172v-72h12z" fill="#AEBCD1" />
              <circle cx="100" cy="100" r="9" fill="#22395C" />
              <circle cx="100" cy="100" r="7" fill="#DCE4F0" />
              <circle cx="98" cy="98" r="2.5" fill="#FFFFFF" />
            </svg>
          </div>
        </div>

        {/* Odsjaj na staklu */}
        <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 h-full w-full [transform:translateZ(40px)]">
          <defs>
            <linearGradient id={`${id}glare`} x1="40" y1="25" x2="105" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity=".5" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M20 100a80 80 0 0 1 116-71C96 44 62 72 44 157A80 80 0 0 1 20 100z" fill={`url(#${id}glare)`} />
        </svg>
      </div>

      {/* Ukrasi pored kompasa, samo na većim ekranima */}
      <Anchor3DIcon className="!absolute -left-[42%] top-[4%] hidden w-[27%] lg:block" />
      <Lifebuoy3DIcon className="absolute -left-[24%] bottom-[4%] hidden w-[24%] lg:block" />
    </div>
  );
};