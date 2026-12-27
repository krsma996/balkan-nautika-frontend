

 export const HOMEPAGE_PREMIUM_PLANS = [
    { title: "Istaknuti 7 dana", price: "10€", desc: "Vidljiv na naslovnoj i u pretrazi" },
    { title: "Istaknuti 14 dana", price: "18€", desc: "Duže vreme i više pažnje" },
    { title: "VIP paket", price: "30€", desc: "Najbolja vidljivost + istaknuta karta" },
  ];


  /** Isti fontovi kao u globalnom CSS-u: uski za naslove i brojke, Roboto za tekst. */
export const DISPLAY = "[font-family:'Roboto_Condensed','Helvetica_Neue',Helvetica,Arial,sans-serif]";
export const TEXT = "[font-family:Roboto,'Helvetica_Neue',Helvetica,Arial,sans-serif]";

/** Paket sa oznakom "Najbolji izbor". */
export const FEATURED = 1;

/** Izgled kartica redom: svetla, plava i crna sa zlatom. */
export const CARD_STYLES = [
  {
    card: "bg-[linear-gradient(150deg,#FFFFFF_0%,#D9E3F1_100%)] text-[#222831] shadow-[0_30px_60px_-34px_rgba(34,40,49,0.55)] hover:shadow-[0_44px_70px_-32px_rgba(34,40,49,0.65)]",
    engraving: "text-[#385170]/30",
    mark: "text-[#222831]",
    muted: "text-[#4B5565]",
    line: "border-[#222831]/15",
    button: "bg-[#222831] text-white hover:bg-[#385170] focus-visible:ring-[#385170]",
    buttonIcon: "bg-white text-[#222831]",
  },
  {
    card: "bg-[linear-gradient(150deg,#4A6A92_0%,#22364F_100%)] text-white shadow-[0_30px_60px_-30px_rgba(34,54,79,0.8)] hover:shadow-[0_44px_70px_-28px_rgba(34,54,79,0.9)]",
    engraving: "text-[#CFE0F5]/30",
    mark: "text-white",
    muted: "text-[#D5E2F3]",
    line: "border-white/20",
    button: "bg-white text-[#222831] hover:bg-[#D5E2F3] focus-visible:ring-[#385170]",
    buttonIcon: "bg-[#222831] text-white",
  },
  {
    card: "bg-[linear-gradient(150deg,#2A2F37_0%,#0E1116_70%)] text-white shadow-[0_34px_70px_-28px_rgba(10,12,16,0.9)] hover:shadow-[0_50px_80px_-26px_rgba(10,12,16,0.95)]",
    engraving: "text-[#E2C382]/45",
    mark: "bg-[linear-gradient(105deg,#C79A4B_0%,#F7E6BC_28%,#D9B066_50%,#FFF3D2_68%,#B98A3C_100%)] bg-[length:220%_100%] bg-clip-text text-transparent transition-[background-position] duration-[1400ms] ease-out group-hover:[background-position:100%_0] motion-reduce:transition-none",
    muted: "text-[#D6CDB9]",
    line: "border-[#E2C382]/30",
    button: "bg-[#EBD09A] text-[#14181E] hover:bg-[#F7E6BC] focus-visible:ring-[#B98A3C]",
    buttonIcon: "bg-[#14181E] text-[#EBD09A]",
  },
];