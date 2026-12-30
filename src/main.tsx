import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { AuthProvider } from "../src/config/AuthProvider";
import { UserAccountProvider } from "./features/user-profile/store/UserAccountProvider";
import { queryClient } from "./config/QueryClient";
import { QueryClientProvider } from "@tanstack/react-query";



createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <UserAccountProvider>
          <App />
        </UserAccountProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);