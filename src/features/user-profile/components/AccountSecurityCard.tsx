import type { ComponentType, SVGProps } from "react";
import {
  ArrowTopRightOnSquareIcon,
  CalendarDaysIcon,
  ClockIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
} from "@heroicons/react/24/outline";

import { useAuth } from "../../../config/AuthProvider";
import type { UserAccount } from "../model/UserAccount";
import { formatDate, formatDateTime } from "../../../utils/profileFormatters";
import { ProfileCard } from "./ProfileCard";

type AccountSecurityCardProps = {
  user: UserAccount;
};

export const AccountSecurityCard = ({ user }: AccountSecurityCardProps) => {
  const { keycloak } = useAuth();

  return (
    <ProfileCard title="Nalog i bezbednost">
      <ul className="divide-y divide-[#EEF1F7]">
        <SecurityRow
          icon={user.emailVerified ? ShieldCheckIcon : ShieldExclamationIcon}
          iconClassName={
            user.emailVerified
              ? "bg-emerald-50 text-emerald-600"
              : "bg-amber-50 text-amber-600"
          }
          label="Verifikacija emaila"
          value={user.emailVerified ? "Potvrđen" : "Čeka potvrdu"}
        />

        <SecurityRow
          icon={ClockIcon}
          label="Poslednja prijava"
          value={formatDateTime(user.lastLoginAt) ?? "—"}
        />

        <SecurityRow
          icon={CalendarDaysIcon}
          label="Član od"
          value={formatDate(user.memberSince) ?? "—"}
        />
      </ul>

      <button
        type="button"
        onClick={() => keycloak.accountManagement()}
        className="
          mt-5 inline-flex w-full items-center justify-center gap-2
          rounded-lg border border-[#D5DDEA] bg-white
          px-4 py-2.5 text-sm font-semibold text-[#385170]
          transition-all duration-200
          hover:border-[#385170] hover:bg-[#F5F8FC]
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-[#7897B7]
        "
      >
        Upravljaj nalogom
        <ArrowTopRightOnSquareIcon className="h-4 w-4" />
      </button>

      <p className="mt-3 text-xs leading-relaxed text-[#8A97AA]">
        Lozinka, email adresa i dvofaktorska prijava menjaju se u zaštićenom
        portalu za prijavu.
      </p>
    </ProfileCard>
  );
};

/* ------------------------------------------------------------------ */

type SecurityRowProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconClassName?: string;
  label: string;
  value: string;
};

const SecurityRow = ({
  icon: Icon,
  iconClassName = "bg-[#EEF2F8] text-[#385170]",
  label,
  value,
}: SecurityRowProps) => (
  <li className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
    <span
      className={`
        flex h-9 w-9 shrink-0 items-center justify-center rounded-lg
        ${iconClassName}
      `}
    >
      <Icon className="h-[18px] w-[18px]" />
    </span>

    <div className="min-w-0">
      <p className="text-xs text-[#8A97AA]">{label}</p>
      <p className="truncate text-sm font-medium text-[#222831]">{value}</p>
    </div>
  </li>
);
