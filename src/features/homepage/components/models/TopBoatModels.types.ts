import img1 from "../../../../img/popular-boats-component/1.svg";
import img2 from "../../../../img/popular-boats-component/2.png";
import img3 from "../../../../img/popular-boats-component/3.png";
import img4 from "../../../../img/popular-boats-component/4.png";
import img5 from "../../../../img/popular-boats-component/5.png";
import img6 from "../../../../img/popular-boats-component/6.png";
import img7 from "../../../../img/popular-boats-component/7.png";
import img8 from "../../../../img/popular-boats-component/8.png";
import img9 from "../../../../img/popular-boats-component/9.png";
import img10 from "../../../../img/popular-boats-component/10.png";
import img11 from "../../../../img/popular-boats-component/11.png";
import img12 from "../../../../img/popular-boats-component/12.png";
import img13 from "../../../../img/popular-boats-component/13.svg";
import img14 from "../../../../img/popular-boats-component/14.png";
import img15 from "../../../../img/popular-boats-component/15.svg";

export type TopBoatModel = {
  img: string;
  name: string;
  country: string;
  /** Link ka oglasima proizvođača. */
  href?: string;
  /** Optička korekcija veličine logotipa (1 = bez korekcije). */
  scale?: number;
  /** Tamna kartica, za logotipe koji se gube na beloj podlozi. */
  tone?: "light" | "dark";
};

export const TOP_BOAT_MODELS: TopBoatModel[] = [
  { img: img1, name: "Bayliner", country: "Sjedinjene Američke Države", scale: 0.92 },
  { img: img2, name: "Jeanneau", country: "Francuska", scale: 1.7 },
  { img: img3, name: "Horizon Yachts", country: "Tajvan", scale: 1.3 },
  { img: img4, name: "Palm Beach Motor Yachts", country: "Australija", scale: 1.05 },
  { img: img5, name: "Hanover Yachts", country: "Brazil", scale: 0.85 },
  { img: img6, name: "East Marine Boats", country: "Turska", scale: 0.82 },
  { img: img7, name: "Deo Juvante Yachts", country: "Srbija", scale: 0.88 },
  { img: img8, name: "Ocean Yachts", country: "Sjedinjene Američke Države", scale: 0.78 },
  { img: img9, name: "Passport Yachts", country: "Sjedinjene Američke Države", scale: 0.85 },
  { img: img10, name: "Cobrey Yachts", country: "Poljska", scale: 0.95 },
  { img: img11, name: "Extreme Boats", country: "Novi Zeland", scale: 0.95},
  { img: img12, name: "Cutwater", country: "Sjedinjene Američke Države", scale: 0.82 },
  { img: img13, name: "Bavaria Yachts", country: "Nemačka", scale: 0.84 },
  { img: img14, name: "Lagoon", country: "Francuska", scale: 0.85 },
  { img: img15, name: "Dufour Yachts", country: "Francuska", scale: 0.84 },
];