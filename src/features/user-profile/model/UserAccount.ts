export type UserAccount = {
  username: string;
  email: string;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
  phone: string;
  countryCode: string | null;
  city: string | null;
  avatarUrl: string | null;
  bio: string | null;
  active: boolean;
  /** ISO-8601 sa zonom (Instant), npr. "2026-12-18T12:30:00Z" */
  lastLoginAt: string | null;
  /** LocalDateTime, BEZ zone, npr. "2026-12-18T13:30:00" */
  memberSince: string | null;
};