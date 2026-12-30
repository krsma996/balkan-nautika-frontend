import { keycloak } from "./Keycloack";

const toUrl = (path: string) => window.location.origin + path;

let initPromise: Promise<boolean> | null = null;

export const authService = {
  init: () =>
    (initPromise ??= keycloak.init({
      onLoad: "check-sso",
      pkceMethod: "S256",
      silentCheckSsoRedirectUri: toUrl("/silent-check-sso.html"),
    })),

  // bez argumenta: posle prijave vraća na istu stranicu
  login: (path = window.location.pathname + window.location.search) =>
    keycloak.login({ redirectUri: toUrl(path) }),

  register: () => keycloak.register({ redirectUri: window.location.href }),

  logout: () => keycloak.logout({ redirectUri: window.location.origin }),

  manageAccount: () => keycloak.accountManagement(),

  getAccessToken: async (): Promise<string | undefined> => {
    if (!keycloak.authenticated) return undefined;

    try {
      await keycloak.updateToken(30);
      return keycloak.token;
    } catch (error) {
      console.error("Unable to refresh Keycloak token:", error);
      return undefined;
    }
  },
};
