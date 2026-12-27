/**
 * Crteži brodova za FleetScene. Boje "url(#fleet-...)" su prelivi
 * definisani u FleetScene, pa se ove komponente koriste samo unutar nje.
 * animationDuration = tempo ljuljanja: manji brod se ljulja brže.
 */

const BOAT_MOTION =
  "origin-bottom [transform-box:fill-box] animate-[fleet-bob_5s_ease-in-out_infinite_alternate] motion-reduce:animate-none";

/** Čamac */
export const Dinghy = () => (
  <g className={BOAT_MOTION} style={{ animationDuration: "2.6s" }}>
    <path d="M3 229h7v5l-2 26H5l1-25H3z" fill="#7897B7" />
    <path d="M10 235 65 231Q60 246 48 262H18Q11 248 10 235Z" fill="url(#fleet-hull)" />
    <path d="M10 236 65 232" stroke="#C8A45D" strokeWidth="2" />
  </g>
);

/** Gliser */
export const Speedboat = () => (
  <g className={BOAT_MOTION} style={{ animationDuration: "3.2s", animationDelay: "-1.1s" }}>
    <path d="M79 221h9v9l-3 30h-3l1-29h-4z" fill="#7897B7" />
    <path d="M126 229 139 211H144L162 227Z" fill="url(#fleet-glass)" />
    <path d="M100 230V221Q100 218 103 218H113V229Z" fill="#B7C5D8" />
    <path d="M87 230Q140 228 190 222Q176 244 152 262H93Q87 246 87 230Z" fill="url(#fleet-hull)" />
    <path d="M88 237Q140 236 181 231" stroke="#C8A45D" strokeWidth="2" />
  </g>
);

/** Jedrilica */
export const Sailboat = () => (
  <g className={BOAT_MOTION} style={{ animationDuration: "4.4s", animationDelay: "-2s" }}>
    <path d="M288 50Q250 120 229 210H288Z" fill="url(#fleet-sail)" />
    <path d="M294 60 349 221Q320 220 298 211Q303 136 294 60Z" fill="url(#fleet-jib)" />
    <path d="M267 96H288M253 134H288M241 172H288" stroke="#B7C5D8" />
    <path d="M291 42V230M226 213H291" stroke="#7897B7" strokeWidth="2.5" />
    <path d="M248 232 257 221H304Q316 222 326 229Z" fill="#B7C5D8" />
    <path d="M264 225H302" stroke="#385170" strokeWidth="3" strokeLinecap="round" />
    <path d="M210 231Q284 229 358 222Q348 244 326 262H226Q213 248 210 231Z" fill="url(#fleet-hull)" />
    <path d="M212 238Q284 237 351 231" stroke="#C8A45D" strokeWidth="2" />
  </g>
);

/** Jahta */
export const Yacht = () => (
  <g className={BOAT_MOTION} style={{ animationDuration: "6s", animationDelay: "-3s" }}>
    <path d="M482 162V153" stroke="#7897B7" strokeWidth="3" />
    <path d="M474 154Q474 145 482 145T490 154Z" fill="#E7EAF6" />
    <path d="M452 179 461 161H500L506 166H470L464 179Z" fill="#B7C5D8" />
    <path d="M424 199 434 178H512Q530 180 548 199Z" fill="#D9E1EC" />
    <path d="M444 184H510Q521 185 531 193H440Z" fill="url(#fleet-glass)" />
    <path d="M400 220 409 198H540Q566 200 588 214V220Z" fill="#FFFFFF" />
    <path d="M423 204H536Q552 205 566 212H419Z" fill="url(#fleet-glass)" />
    <path d="M380 218H480Q566 215 640 198Q620 236 588 262H392Q381 244 380 218Z" fill="url(#fleet-hull)" />
    <path d="M470 228H494M504 227H528M538 225H560" stroke="#385170" strokeWidth="4" strokeLinecap="round" />
    <path d="M381 236H617" stroke="#C8A45D" strokeWidth="2" />
  </g>
);