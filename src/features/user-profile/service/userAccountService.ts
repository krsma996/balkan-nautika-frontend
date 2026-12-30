import { apiClient } from "../../../config/ApiClient";
import type { UserAccount } from "../model/UserAccount";
import { USERS_ENDPOINT } from "../model/userEndpoints";




let syncInFlight: { subject: string; promise: Promise<UserAccount> } | null = null;

/**
 * Sinhronizuje ulogovanog korisnika sa backendom (kreira ili ažurira UserAccount).
 * Paralelni pozivi za istog korisnika dele jedan HTTP zahtev.
 */
export const syncCurrentUser = (subject: string): Promise<UserAccount> => {
  if (syncInFlight?.subject === subject) {
    return syncInFlight.promise;
  }

  const promise = apiClient<UserAccount>(`${USERS_ENDPOINT.sync}`, {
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