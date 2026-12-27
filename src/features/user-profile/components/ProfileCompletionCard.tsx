import { CheckIcon } from "@heroicons/react/24/outline";

import type { UserAccount } from "../model/UserAccount";
import { getProfileCompletion } from "../../../utils/profileFormatters";
import { ProfileCard } from "./ProfileCard";

type ProfileCompletionCardProps = {
  user: UserAccount;
};

const RING_RADIUS = 34;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export const ProfileCompletionCard = ({ user }: ProfileCompletionCardProps) => {
  const { percent, items } = getProfileCompletion(user);
  const isComplete = percent === 100;

  return (
    <ProfileCard title="Kompletnost profila">
      <div className="flex items-center gap-5">
        <div className="relative h-20 w-20 shrink-0">
          <svg
            viewBox="0 0 80 80"
            className="h-20 w-20 -rotate-90"
            role="img"
            aria-label={`Profil je popunjen ${percent}%`}
          >
            <circle
              cx="40"
              cy="40"
              r={RING_RADIUS}
              fill="none"
              stroke="#EEF2F8"
              strokeWidth="7"
            />
            <circle
              cx="40"
              cy="40"
              r={RING_RADIUS}
              fill="none"
              stroke={isComplete ? "#059669" : "#385170"}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE * (1 - percent / 100)}
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
          </svg>

          <span
            className="
              absolute inset-0 flex items-center justify-center
              font-[Roboto_Condensed] text-xl font-bold text-[#222831]
            "
          >
            {percent}%
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[#6B7A90]">
          {isComplete
            ? "Odlično! Vaš profil je u potpunosti popunjen."
            : "Kompletan profil povećava poverenje i šanse za uspešnu prodaju."}
        </p>
      </div>

      <ul className="mt-6 space-y-2.5">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-3 text-sm">
            <span
              className={`
                flex h-5 w-5 shrink-0 items-center justify-center rounded-full
                ${
                  item.done
                    ? "bg-[#385170] text-white"
                    : "border-[1.5px] border-[#CBD5E3] bg-white"
                }
              `}
            >
              {item.done && <CheckIcon className="h-3 w-3" strokeWidth={3} />}
            </span>

            <span
              className={
                item.done ? "text-[#3A4556]" : "font-medium text-[#222831]"
              }
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </ProfileCard>
  );
};
