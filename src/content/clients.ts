import type { Fact, ImageAsset } from "./types";

// Client logos (docs/07-HOMEPAGE.md), shown in this order. List, logo files and display
// permission confirmed by the product owner on 2026-10-12; it replaces the earlier list.
// Logo width/height are the files' own dimensions (the viewBox for SVGs). Raster logos are
// pre-sized to fit 280x112 (2x the largest display size, 140x56) to keep page weight down.

export interface Client extends Fact {
  id: string;
  name: string;
  logo?: ImageAsset;
}

const CONFIRMED = "Client list, logo and display permission confirmed 2026-10-12.";
const CONFIRMED_ADDED = "Added by the product owner with logo file on 2026-10-13.";

export const clients: readonly Client[] = [
  {
    id: "k2-partnering",
    name: "K2 Partnering Solutions",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/k2-partnering.svg", width: 1000, height: 1000 },
  },
  {
    id: "square-one-resources",
    name: "Square One Resources",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/square-one-resources.svg", width: 217, height: 88 },
  },
  {
    id: "absyz",
    name: "Absyz",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/absyz.png", width: 233, height: 112 },
  },
  {
    id: "freedom-consulting",
    name: "Freedom Consulting Inc",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/freedom-consulting.png", width: 280, height: 75 },
  },
  {
    id: "cloud-analogy",
    name: "Cloud Analogy",
    status: "confirmed",
    note: `${CONFIRMED} The file is a small icon without the name (72x45); a full logo would read better.`,
    logo: { src: "/clients/cloud-analogy.png", width: 72, height: 45 },
  },
  {
    id: "cloud-intellect",
    name: "Cloud Intellect",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/cloud-intellect.png", width: 280, height: 111 },
  },
  {
    id: "hic-global",
    name: "HIC Global Solutions",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/hic-global.svg", width: 1080, height: 574 },
  },
  {
    id: "kloudrac",
    name: "Kloudrac",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/kloudrac.png", width: 290, height: 89 },
  },
  {
    id: "zordial",
    name: "Zordial",
    status: "confirmed",
    note: CONFIRMED,
    logo: { src: "/clients/zordial.png", width: 145, height: 112 },
  },
  {
    id: "rapidflow",
    name: "Rapidflow",
    status: "confirmed",
    note: CONFIRMED_ADDED,
    logo: { src: "/clients/rapidflow.png", width: 219, height: 112 },
  },
  {
    id: "mouri-tech",
    name: "MOURI Tech",
    status: "confirmed",
    note: CONFIRMED_ADDED,
    logo: { src: "/clients/mouri-tech.png", width: 280, height: 57 },
  },
  {
    id: "infoglen",
    name: "Infoglen",
    status: "confirmed",
    note: CONFIRMED_ADDED,
    logo: { src: "/clients/infoglen.png", width: 209, height: 112 },
  },
  {
    id: "emudhra",
    name: "eMudhra",
    status: "confirmed",
    note: CONFIRMED_ADDED,
    logo: { src: "/clients/emudhra.png", width: 280, height: 77 },
  },
  {
    id: "crossdoor",
    name: "Crossdoor",
    status: "confirmed",
    note: CONFIRMED_ADDED,
    logo: { src: "/clients/crossdoor.png", width: 280, height: 54 },
  },
  {
    id: "tekshiras",
    name: "Tekshiras",
    status: "confirmed",
    note: `${CONFIRMED_ADDED} Cropped from the supplied 200x200 CMYK teckshiras.jpg and converted to sRGB; a larger source would look sharper.`,
    logo: { src: "/clients/tekshiras.png", width: 177, height: 48 },
  },
  {
    id: "wildnet",
    name: "Wildnet Technologies",
    status: "confirmed",
    note: `${CONFIRMED_ADDED} The supplied wildnet.webp has white "NET" text for dark backgrounds; this copy recolours it dark grey.`,
    logo: { src: "/clients/wildnet-on-light.png", width: 280, height: 70 },
  },
];
