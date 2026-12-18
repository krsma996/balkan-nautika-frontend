import {
  ArrowPathIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";

/* ------------------------------------------------------------------ */
/* Loading                                                             */
/* ------------------------------------------------------------------ */

const Bone = ({ className = "" }: { className?: string }) => (
  <div className={`animate-pulse rounded-md bg-[#E6EBF3] ${className}`} />
);

export const ProfileSkeleton = () => {
  return (
    <div aria-busy="true" aria-label="Učitavanje profila">
      <div className="bg-[#222831]">
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-14 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="h-28 w-28 animate-pulse rounded-[20px] bg-white/10" />
            <div className="space-y-3">
              <div className="h-8 w-64 animate-pulse rounded-md bg-white/10" />
              <div className="h-4 w-32 animate-pulse rounded-md bg-white/10" />
              <div className="flex gap-2 pt-1">
                <div className="h-6 w-28 animate-pulse rounded-full bg-white/10" />
                <div className="h-6 w-28 animate-pulse rounded-full bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="
          relative mx-auto -mt-16 grid max-w-7xl gap-6
          px-4 pb-16 sm:px-6 lg:grid-cols-3 lg:px-8
        "
      >
        <div className="space-y-6 lg:col-span-2">
          <SkeletonCard rows={3} />
          <SkeletonCard rows={2} />
        </div>
        <div className="space-y-6">
          <SkeletonCard rows={4} />
          <SkeletonCard rows={3} />
        </div>
      </div>
    </div>
  );
};

const SkeletonCard = ({ rows }: { rows: number }) => (
  <div className="rounded-2xl border border-[#E3E8F1] bg-white p-6">
    <Bone className="h-5 w-40" />
    <Bone className="mt-2 h-3.5 w-64" />
    <div className="mt-6 space-y-5">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-4">
          <Bone className="h-10 w-10 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Bone className="h-3 w-24" />
            <Bone className="h-4 w-48" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Error                                                               */
/* ------------------------------------------------------------------ */

type ProfileErrorProps = {
  message?: string | null;
  onRetry: () => void;
};

export const ProfileError = ({ message, onRetry }: ProfileErrorProps) => {
  return (
    <div className="mx-auto flex max-w-7xl justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div
        role="alert"
        className="
          w-full max-w-md rounded-2xl border border-[#E3E8F1]
          bg-white p-8 text-center
          shadow-[0_12px_32px_-12px_rgba(34,40,49,0.12)]
        "
      >
        <span
          className="
            mx-auto flex h-14 w-14 items-center justify-center
            rounded-full bg-amber-50 text-amber-600
          "
        >
          <ExclamationTriangleIcon className="h-7 w-7" />
        </span>

        <h2
          className="
            mt-5 font-[Roboto_Condensed] text-xl font-bold
            tracking-[0.02em] text-[#222831]
          "
        >
          Profil trenutno nije dostupan
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-[#6B7A90]">
          Nismo uspeli da učitamo vaše podatke. Proverite internet konekciju i
          pokušajte ponovo.
        </p>

        {message && (
          <p
            className="
              mt-4 rounded-lg bg-[#F5F7FB] px-3 py-2
              font-mono text-xs text-[#8A97AA]
            "
          >
            {message}
          </p>
        )}

        <button
          type="button"
          onClick={onRetry}
          className="
            mt-6 inline-flex items-center justify-center gap-2
            rounded-lg bg-[#385170] px-5 py-2.5
            text-sm font-semibold text-white
            transition-colors duration-200 hover:bg-[#4a668a]
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#7897B7] focus-visible:ring-offset-2
          "
        >
          <ArrowPathIcon className="h-4 w-4" />
          Pokušaj ponovo
        </button>
      </div>
    </div>
  );
};
