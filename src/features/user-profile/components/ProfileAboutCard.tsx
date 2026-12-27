import { ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/outline";

import { ProfileCard } from "./ProfileCard";

type ProfileAboutCardProps = {
  bio: string | null;
};

export const ProfileAboutCard = ({ bio }: ProfileAboutCardProps) => {
  const hasBio = Boolean(bio?.trim());

  return (
    <ProfileCard
      title="O meni"
      description="Kratak opis koji kupci i prodavci vide uz vaše oglase."
    >
      {hasBio ? (
        <p className="whitespace-pre-line text-[15px] leading-relaxed text-[#3A4556]">
          {bio}
        </p>
      ) : (
        <div
          className="
            flex flex-col items-center gap-3
            rounded-xl border border-dashed border-[#D5DDEA]
            bg-[#F8FAFD] px-6 py-10 text-center
          "
        >
          <span
            className="
              flex h-12 w-12 items-center justify-center
              rounded-full bg-[#EEF2F8] text-[#7897B7]
            "
          >
            <ChatBubbleBottomCenterTextIcon className="h-6 w-6" />
          </span>

          <div>
            <p className="font-medium text-[#222831]">Još niste dodali opis</p>
            <p className="mt-1 max-w-sm text-sm text-[#6B7A90]">
              Profili sa opisom ulivaju više poverenja. Napišite nešto o sebi,
              svom plovilu ili iskustvu na moru.
            </p>
          </div>
        </div>
      )}
    </ProfileCard>
  );
};
