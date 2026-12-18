import { useUserAccount } from "../../store/UserAccountProvider";
import { NavBarHeader } from "../homepage/components/navbar-header/NavBarHeader";
import { Footer } from "../homepage/components/footer/Footer";

import { AccountSecurityCard } from "./components/AccountSecurityCard";
import { ProfileAboutCard } from "./components/ProfileAboutCard";
import { ProfileCompletionCard } from "./components/ProfileCompletionCard";
import { ProfileDetailsCard } from "./components/ProfileDetailsCard";
import { ProfileHero } from "./components/ProfileHero";
import { ProfileError, ProfileSkeleton } from "./components/ProfileStates";

export const UserProfile = () => {
  const { user, status, error, retry } = useUserAccount();

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6FA]">
      <NavBarHeader />

      <main className="flex-1">
        {status === "error" ? (
          <ProfileError message={error} onRetry={retry} />
        ) : status !== "ready" || !user ? (
          <ProfileSkeleton />
        ) : (
          <>
            <ProfileHero user={user} />

            <div
              className="
                relative mx-auto -mt-16 grid max-w-7xl
                items-start gap-6
                px-4 pb-16 sm:px-6
                lg:grid-cols-3 lg:px-8
              "
            >
              <div className="space-y-6 lg:col-span-2">
                <ProfileDetailsCard user={user} />
                <ProfileAboutCard bio={user.bio} />
              </div>

              <aside className="space-y-6 lg:sticky lg:top-6">
                <ProfileCompletionCard user={user} />
                <AccountSecurityCard user={user} />
              </aside>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};
