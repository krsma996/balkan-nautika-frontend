import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  AtSymbolIcon,
  EnvelopeIcon,
  FlagIcon,
  PhoneIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

import type { UserAccount } from "../model/UserAccount";
import { formatCountry } from "../../../utils/profileFormatters";
import { ProfileCard } from "./ProfileCard";

type ProfileDetailsCardProps = {
  user: UserAccount;
};

export const ProfileDetailsCard = ({ user }: ProfileDetailsCardProps) => {
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <ProfileCard
      title="Lični podaci"
      description="Ime, korisničko ime i email preuzimaju se iz vašeg naloga za prijavu."
    >
      <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <DetailItem icon={UserIcon} label="Ime i prezime" value={fullName} />

        <DetailItem
          icon={AtSymbolIcon}
          label="Korisničko ime"
          value={user.username}
        />

        <DetailItem
          icon={EnvelopeIcon}
          label="Email adresa"
          value={user.email}
          extra={
            user.emailVerified ? (
              <StatusPill tone="success">Potvrđen</StatusPill>
            ) : (
              <StatusPill tone="warning">Nije potvrđen</StatusPill>
            )
          }
        />

        <DetailItem icon={PhoneIcon} label="Telefon" value={user.phone} />


        <DetailItem
          icon={FlagIcon}
          label="Država"
          value={formatCountry(user.countryCode)}
        />
      </dl>
    </ProfileCard>
  );
};

/* ------------------------------------------------------------------ */

type DetailItemProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value?: string | null;
  extra?: ReactNode;
};

const DetailItem = ({ icon: Icon, label, value, extra }: DetailItemProps) => {
  const hasValue = Boolean(value?.trim());

  return (
    <div className="flex items-start gap-4">
      <span
        className="
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-xl bg-[#EEF2F8] text-[#385170]
        "
      >
        <Icon className="h-5 w-5" />
      </span>

      <div className="min-w-0 flex-1">
        <dt
          className="
            text-[11px] font-semibold uppercase
            tracking-[0.12em] text-[#8A97AA]
          "
        >
          {label}
        </dt>

        <dd className="mt-1 flex flex-wrap items-center gap-2">
          {hasValue ? (
            <span className="break-all text-[15px] font-medium text-[#222831]">
              {value}
            </span>
          ) : (
            <span className="text-[15px] italic text-[#A3AEBE]">Nije uneto</span>
          )}

          {extra}
        </dd>
      </div>
    </div>
  );
};

const StatusPill = ({
  tone,
  children,
}: {
  tone: "success" | "warning";
  children: ReactNode;
}) => (
  <span
    className={`
      inline-flex items-center rounded-full px-2 py-0.5
      text-[11px] font-semibold
      ${
        tone === "success"
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15"
          : "bg-amber-50 text-amber-700 ring-1 ring-amber-600/15"
      }
    `}
  >
    {children}
  </span>
);
