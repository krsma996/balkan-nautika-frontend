import type { UserAccount } from "../features/user-profile/model/UserAccount";

const LOCALE = "sr-Latn-RS";

const toValidDate = (value?: string | null): Date | null => {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

/** "18. decembar 2026." */
export const formatDate = (value?: string | null): string | null => {
  const date = toValidDate(value);

  return date
    ? new Intl.DateTimeFormat(LOCALE, {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(date)
    : null;
};

/** "18. decembar 2026. 14:30" */
export const formatDateTime = (value?: string | null): string | null => {
  const date = toValidDate(value);

  return date
    ? new Intl.DateTimeFormat(LOCALE, {
        dateStyle: "long",
        timeStyle: "short",
      }).format(date)
    : null;
};

/** "RS" -> "Srbija" */
export const formatCountry = (code?: string | null): string | null => {
  if (!code) {
    return null;
  }

  try {
    return (
      new Intl.DisplayNames([LOCALE], { type: "region" }).of(
        code.toUpperCase()
      ) ?? code
    );
  } catch {
    return code;
  }
};

export const getFullName = (user: UserAccount): string => {
  const fullName = [user.firstName, user.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return fullName || user.username;
};

export const getInitials = (user: UserAccount): string => {
  const first = user.firstName?.trim()[0];
  const last = user.lastName?.trim()[0];

  if (first || last) {
    return `${first ?? ""}${last ?? ""}`.toUpperCase();
  }

  return user.username.slice(0, 2).toUpperCase();
};

export type CompletionItem = {
  key: string;
  label: string;
  done: boolean;
};

export type ProfileCompletion = {
  percent: number;
  items: CompletionItem[];
};

const hasText = (value?: string | null) => Boolean(value?.trim());

export const getProfileCompletion = (user: UserAccount): ProfileCompletion => {
  const items: CompletionItem[] = [
    {
      key: "name",
      label: "Ime i prezime",
      done: hasText(user.firstName) && hasText(user.lastName),
    },
    { key: "email", label: "Potvrđen email", done: user.emailVerified },
    { key: "phone", label: "Broj telefona", done: hasText(user.phone) },
    { key: "city", label: "Grad", done: hasText(user.city) },
    { key: "country", label: "Država", done: hasText(user.countryCode) },
    { key: "avatar", label: "Profilna fotografija", done: hasText(user.avatarUrl) },
    { key: "bio", label: "Opis profila", done: hasText(user.bio) },
  ];

  const completed = items.filter((item) => item.done).length;

  return {
    percent: Math.round((completed / items.length) * 100),
    items,
  };
};
