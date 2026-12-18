import type { ReactNode } from "react";

type ProfileCardProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Zajednički okvir za sve kartice na profil stranici. */
export const ProfileCard = ({
  title,
  description,
  action,
  children,
  className = "",
}: ProfileCardProps) => {
  return (
    <section
      className={`
        rounded-2xl border border-[#E3E8F1] bg-white
        shadow-[0_1px_2px_rgba(34,40,49,0.04),0_12px_32px_-12px_rgba(34,40,49,0.12)]
        ${className}
      `}
    >
      <header
        className="
          flex items-start justify-between gap-4
          border-b border-[#EEF1F7]
          px-6 py-5
        "
      >
        <div>
          <h2
            className="
              font-[Roboto_Condensed] text-lg font-bold
              tracking-[0.02em] text-[#222831]
            "
          >
            {title}
          </h2>

          {description && (
            <p className="mt-1 text-sm text-[#6B7A90]">{description}</p>
          )}
        </div>

        {action}
      </header>

      <div className="px-6 py-5">{children}</div>
    </section>
  );
};
