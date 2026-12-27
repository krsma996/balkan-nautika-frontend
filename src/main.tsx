import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { AuthProvider } from "../src/config/AuthProvider";
import { UserAccountProvider } from "./features/user-profile/store/UserAccountProvider";



createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <UserAccountProvider>
        <App />
      </UserAccountProvider>
    </AuthProvider>
  </StrictMode>,
);