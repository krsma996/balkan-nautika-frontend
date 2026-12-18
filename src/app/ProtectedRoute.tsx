import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../config/AuthProvider";

export const ProtectedRoute = () => {
  const { initialized, authenticated, keycloak } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (initialized && !authenticated) {
      keycloak.login({
        redirectUri:
          window.location.origin + location.pathname + location.search,
      });
    }
  }, [
    initialized,
    authenticated,
    keycloak,
    location.pathname,
    location.search,
  ]);

  if (!initialized || !authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <span className="text-gray-500">Loading…</span>
      </div>
    );
  }

  return <Outlet />;
};
