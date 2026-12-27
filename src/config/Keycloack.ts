import Keycloak from "keycloak-js";

type RuntimeConfig = {
  KEYCLOAK_URL?: string;
  KEYCLOAK_REALM?: string;
  KEYCLOAK_CLIENT_ID?: string;
};

declare global {
  interface Window {
    __APP_CONFIG__?: RuntimeConfig;
  }
}

const runtime = window.__APP_CONFIG__ ?? {};

export const keycloak = new Keycloak({
  url: runtime.KEYCLOAK_URL || import.meta.env.VITE_KEYCLOAK_URL,
  realm: runtime.KEYCLOAK_REALM || import.meta.env.VITE_KEYCLOAK_REALM,
  clientId:
    runtime.KEYCLOAK_CLIENT_ID || import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
});

export let keycloakInitialization: Promise<boolean> | null = null;

export const initializeKeycloak = () => {
  if (!keycloakInitialization) {
    keycloakInitialization = keycloak.init({
      onLoad: "check-sso",
      pkceMethod: "S256",
      silentCheckSsoRedirectUri:
        window.location.origin + "/silent-check-sso.html",
    });
  }

  return keycloakInitialization;
};
