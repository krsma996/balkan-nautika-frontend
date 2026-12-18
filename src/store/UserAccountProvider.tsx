import React, {createContext,useCallback,useContext,useEffect,useState,} from "react";
import { useAuth } from "../config/AuthProvider";
import type { UserAccount } from "../features/user-profile/model/UserAccount";
import { syncCurrentUser } from "../features/user-profile/service/userAccountService";

type SyncStatus = "idle" | "loading" | "ready" | "error";

type UserAccountContextType = {
  user: UserAccount | null;
  status: SyncStatus;
  error: string | null;
  retry: () => void;
};

const UserAccountContext = createContext<UserAccountContextType | null>(null);

export const UserAccountProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { initialized, authenticated, keycloak } = useAuth();

  const [user, setUser] = useState<UserAccount | null>(null);
  const [status, setStatus] = useState<SyncStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const subject = authenticated ? keycloak.subject : undefined;

  useEffect(() => {
    if (!initialized) {
      return;
    }

    if (!subject) {
      setUser(null);
      setStatus("idle");
      setError(null);
      return;
    }

    let active = true;

    setStatus("loading");
    setError(null);

    syncCurrentUser(subject)
      .then((account) => {
        if (!active) return;
        setUser(account);
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (!active) return;
        console.error("User account sync failed:", err);
        setUser(null);
        setError(err instanceof Error ? err.message : "Sync failed.");
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [initialized, subject, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return (
    <UserAccountContext.Provider value={{ user, status, error, retry }}>
      {children}
    </UserAccountContext.Provider>
  );
};

export const useUserAccount = (): UserAccountContextType => {
  const context = useContext(UserAccountContext);

  if (!context) {
    throw new Error("useUserAccount must be used inside UserAccountProvider");
  }

  return context;
};
