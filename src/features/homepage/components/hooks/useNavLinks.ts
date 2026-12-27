import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../config/AuthProvider";
import { useUserAccount } from "../../../user-profile/store/UserAccountProvider";

export const useNavLinks = () => {
  const { keycloak, authenticated } = useAuth();
  const { user } = useUserAccount();
  const navigate = useNavigate();

  const firstName = user?.firstName ?? keycloak.tokenParsed?.given_name;
  const lastName = user?.lastName ?? keycloak.tokenParsed?.family_name;

  const displayName =
    [firstName, lastName].filter(Boolean).join(" ") ||
    user?.username ||
    keycloak.tokenParsed?.preferred_username ||
    "Korisnik";

  const handleLogin = () => {
    keycloak.login({ redirectUri: window.location.href });
  };

  const handleRegister = () => {
    keycloak.register({ redirectUri: window.location.href });
  };

  const handleLogout = () => {
    keycloak.logout({ redirectUri: window.location.origin });
  };

  const handlePostAd = () => {
    if (authenticated) {
      navigate("/postavi-oglas");
      return;
    }

    keycloak.login({
      redirectUri: window.location.origin + "/postavi-oglas",
    });
  };

  const handleProfile = () => navigate("/profile");
  const handleMyAds = () => navigate("/moji-oglasi");

  return {
    keycloak,
    authenticated,
    displayName,
    handleLogin,
    handleRegister,
    handleLogout,
    handlePostAd,
    handleProfile,
    handleMyAds,
  };
};
