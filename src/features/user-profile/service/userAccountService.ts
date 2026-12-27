import { apiClient } from "../../../config/ApiClient";
import type { UserAccount } from "../model/UserAccount";

const USERS_ENDPOINT = "/users";

let syncInFlight: { subject: string; promise: Promise<UserAccount> } | null = null;

/**
 * Sinhronizuje ulogovanog korisnika sa backendom (kreira ili ažurira UserAccount).
 * Paralelni pozivi za istog korisnika dele jedan HTTP zahtev.
 */
export const syncCurrentUser = (subject: string): Promise<UserAccount> => {
  if (syncInFlight?.subject === subject) {
    return syncInFlight.promise;
  }

  const promise = apiClient<UserAccount>(`${USERS_ENDPOINT}`, {
    method: "POST",
    authenticated: true,
  }).finally(() => {
    if (syncInFlight?.promise === promise) {
      syncInFlight = null;
    }
  });

  syncInFlight = { subject, promise };
  return promise;
};