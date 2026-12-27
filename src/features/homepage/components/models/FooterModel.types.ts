import { faFacebookF,faInstagram,faLinkedinIn,faYoutube,faXTwitter} from "@fortawesome/free-brands-svg-icons";

export type FooterLink = {
  id: number;
  label: string;
  href: string;
};

export type FooterGroup = {
  id: number;
  label: string;
  items: FooterLink[];
};

export const FOOTER_QUICK_LINKS: FooterGroup[] = [
  {
    id: 1,
    label: "Brzi linkovi",
    items: [
      { id: 1, label: "Kontakt", href: "/kontakt" },
      { id: 2, label: "Uslovi koriscenja", href: "/uslovi-koriscenja" },
      { id: 3, label: "Privatnost", href: "/privatnost" },
      { id: 4, label: "Kolacici", href: "/kolacici" },
      { id: 5, label: "Medijski paket", href: "/medijski-paket" },
      { id: 6, label: "Ugovor za oglasivace", href: "/ugovor-za-oglasivace" },
      { id: 7, label: "Izbor oglasa", href: "/izbor-oglasa" },
      { id: 8, label: "Ne prodaj moje licne podatke", href: "/ne-prodaj-moje-licne-podatke" },
    ],
  },
];

export const FOOTER_QUICK_SEARCH: FooterGroup[] = [
  {
    id: 1,
    label: "Brza Pretraga",
    items: [
      { id: 1, label: "Srbija", href: "/pretraga/region/srbija" },
      { id: 2, label: "Hrvatska", href: "/pretraga/region/hrvatska" },
      { id: 3, label: "Crna Gora", href: "/pretraga/region/crna-gora" },
      { id: 4, label: "Grcka", href: "/pretraga/region/grcka" },
      { id: 5, label: "Slovenija", href: "/pretraga/region/slovenija" },
      { id: 6, label: "Bosna i Hercegovina", href: "/pretraga/region/bosna-i-hercegovina" },
      { id: 7, label: "Rumunija", href: "/pretraga/region/rumunija" },
      { id: 8, label: "Albanija", href: "/pretraga/region/albanija" },
    ],
  },
];

export const SOCIAL_MEDIA_LINKS = [
  { id: 1, icon: faFacebookF, label: "Facebook" },
  { id: 2, icon: faInstagram, label: "Instagram" },
  { id: 3, icon: faYoutube, label: "YouTube" },
  { id: 4, icon: faXTwitter, label: "X" },
  { id: 5, icon: faLinkedinIn, label: "LinkedIn" },
];

/** Mora i poznate luke za pretragu plovila u footeru. */
export const MEDITERRANEAN_SEAS = [
  { label: "Jadransko more", ports: "Split, Zadar, Tivat", href: "#" },
  { label: "Jonsko more", ports: "Krf, Lefkada, Zakintos", href: "#" },
  { label: "Egejsko more", ports: "Atina, Solun, Bodrum", href: "#" },
  { label: "Tirensko more", ports: "Napulj, Palermo, Olbija", href: "#" },
  { label: "Ligursko more", ports: "Đenova, Sanremo, Monako", href: "#" },
  { label: "Balearsko more", ports: "Palma, Ibica, Barselona", href: "#" },
];

/** Tipovi plovila, treća kolona u footeru. */
export const FOOTER_BOAT_TYPES: FooterGroup[] = [
  {
    id: 1,
    label: "Tipovi plovila",
    items: [
      { id:1, label: "Jedrilice", href: "/pretraga/tip/jedrilice" },
      { id:2, label: "Katamarani", href: "/pretraga/tip/katamarani" },
      { id:3, label: "Motorne jahte", href: "/pretraga/tip/motorne-jahte" },
      { id:4, label: "Gliseri", href: "/pretraga/tip/gliseri" },
      { id:5, label: "Gumenjaci", href: "/pretraga/tip/gumenjaci" },
      { id:6, label: "Ribarski čamci", href: "/pretraga/tip/ribarski-camci" },
      { id:7, label: "Guleti", href: "/pretraga/tip/guleti" },
      { id:8, label: "Vodeni skuteri", href: "/pretraga/tip/vodeni-skuteri" },
    ],
  },
];