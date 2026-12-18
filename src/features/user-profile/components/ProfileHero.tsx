import { useState } from "react";

import {CalendarDaysIcon,CheckBadgeIcon,ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

import type { UserAccount } from "../model/UserAccount";
import {formatDate,getFullName,getInitials,} from "../../../utils/profileFormatters";

type ProfileHeroProps = {
  user: UserAccount;
};

export const ProfileHero = ({ user }: ProfileHeroProps) => {


  const memberSince = formatDate(user.memberSince);

  return (
    <section className="relative overflow-hidden bg-[#222831]">
      <HeroBackdrop />

      <div
        className="
          relative mx-auto max-w-7xl
          px-4 pb-28 pt-10
          sm:px-6 lg:px-8 lg:pt-14
        "
      >
        <p
          className="
            mb-8 text-xs font-semibold uppercase
            tracking-[0.18em] text-[#8BA7C5]
          "
        >
          Moj profil
        </p>

        <div
          className="
            flex flex-col gap-8
            lg:flex-row lg:items-end lg:justify-between
          "
        >
          {/* Identity */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <ProfileAvatar user={user} />

            <div className="min-w-0">
              <h1
                className="
                  truncate font-[Roboto_Condensed]
                  text-3xl font-bold leading-tight
                  tracking-[0.03em] text-white
                  sm:text-4xl
                "
              >
                {getFullName(user)}
              </h1>

              <p className="mt-1 text-sm font-medium text-[#8BA7C5]">
                @{user.username}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {user.emailVerified ? (
                  <HeroBadge tone="success" icon={CheckBadgeIcon}>
                    Potvrđen email
                  </HeroBadge>
                ) : (
                  <HeroBadge tone="warning" icon={ExclamationTriangleIcon}>
                    Email nije potvrđen
                  </HeroBadge>
                )}

                <HeroBadge tone={user.active ? "neutral" : "warning"}>
                  <span
                    className={`
                      h-1.5 w-1.5 rounded-full
                      ${user.active ? "bg-emerald-400" : "bg-amber-400"}
                    `}
                  />
                  {user.active ? "Aktivan nalog" : "Neaktivan nalog"}
                </HeroBadge>

                {memberSince && (
                  <HeroBadge tone="neutral" icon={CalendarDaysIcon}>
                    Član od {memberSince}
                  </HeroBadge>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row">
           

    
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */

const ProfileAvatar = ({ user }: { user: UserAccount }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(user.avatarUrl) && !imageFailed;

  return (
    <div className="relative shrink-0">
      <div
        className="
          absolute -inset-1 rounded-[22px]
          bg-gradient-to-br from-[#8BA7C5]/60 via-[#385170]/40 to-transparent
          blur-[2px]
        "
      />

      <div
        className="
          relative flex h-24 w-24 items-center justify-center
          overflow-hidden rounded-[20px]
          border border-white/15
          bg-gradient-to-br from-[#385170] to-[#7897B7]
          sm:h-28 sm:w-28
        "
      >
        {showImage ? (
          <img
            src={user.avatarUrl!}
            alt={getFullName(user)}
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            className="
              font-[Roboto_Condensed] text-3xl font-bold
              tracking-[0.06em] text-white
              sm:text-4xl
            "
          >
            {getInitials(user)}
          </span>
        )}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */

type BadgeTone = "success" | "warning" | "neutral";

const BADGE_TONES: Record<BadgeTone, string> = {
  success: "border-emerald-400/25 bg-emerald-400/10 text-emerald-200",
  warning: "border-amber-400/25 bg-amber-400/10 text-amber-200",
  neutral: "border-white/10 bg-white/5 text-white/75",
};

const HeroBadge = ({
  tone,
  icon: Icon,
  children,
}: {
  tone: BadgeTone;
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  children: React.ReactNode;
}) => (
  <span
    className={`
      inline-flex items-center gap-1.5
      rounded-full border px-3 py-1
      text-xs font-medium
      ${BADGE_TONES[tone]}
    `}
  >
    {Icon && <Icon className="h-3.5 w-3.5" />}
    {children}
  </span>
);

/* ------------------------------------------------------------------ */

/** Diskretan nautički motiv: talasi i kompas, bez dodatnih slika. */
const HeroBackdrop = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
    <div
      className="
        absolute inset-0
        bg-[radial-gradient(ellipse_at_top_right,rgba(56,81,112,0.55),transparent_60%)]
      "
    />

    <svg
      className="absolute -right-24 -top-24 h-[420px] w-[420px] opacity-[0.07]"
      viewBox="0 0 200 200"
      fill="none"
    >
      <circle cx="100" cy="100" r="96" stroke="#E7EAF6" strokeWidth="1" />
      <circle cx="100" cy="100" r="70" stroke="#E7EAF6" strokeWidth="0.75" />
      <circle cx="100" cy="100" r="44" stroke="#E7EAF6" strokeWidth="0.5" />
      <path d="M100 4V196M4 100H196" stroke="#E7EAF6" strokeWidth="0.5" />
      <path d="M100 30L112 100L100 170L88 100Z" stroke="#E7EAF6" strokeWidth="1" />
    </svg>

    <svg
      className="absolute bottom-0 left-0 h-24 w-full"
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M0 56C160 32 320 32 480 52C640 72 800 76 960 58C1120 40 1280 36 1440 50"
        stroke="#8BA7C5"
        strokeOpacity="0.12"
        strokeWidth="1.5"
      />
      <path
        d="M0 76C180 56 360 58 540 72C720 86 900 88 1080 74C1260 60 1350 60 1440 66"
        stroke="#8BA7C5"
        strokeOpacity="0.08"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);
