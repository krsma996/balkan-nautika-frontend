import Keycloak from "keycloak-js";

// --------------------------------------------------
// Runtime configuration
// --------------------------------------------------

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

const runtimeConfig = window.__APP_CONFIG__ ?? {};

const keycloakConfig = {
  url:      runtimeConfig.KEYCLOAK_URL       || import.meta.env.VITE_KEYCLOAK_URL,
  realm:    runtimeConfig.KEYCLOAK_REALM     || import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: runtimeConfig.KEYCLOAK_CLIENT_ID || import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
};

// --------------------------------------------------
// Keycloak instance
// --------------------------------------------------

export const keycloak = new Keycloak(keycloakConfig);