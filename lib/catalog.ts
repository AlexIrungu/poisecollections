import type { StaticImageData } from "next/image";

// Client-safe catalogue types and constants. Never import lib/products.ts into client components
// (it pulls in every image); pass the data down as props.

export const categories = [
  { slug: "sneakers", label: "Sneakers", blurb: "Everyday low-tops, runners and retro mids." },
  { slug: "loafers", label: "Loafers", blurb: "Leather slip-ons that dress up or down." },
  { slug: "sandals", label: "Sandals", blurb: "Buckled footbeds and leather slides." },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export type Variant = {
  color: string;
  // First image is the cover for this colour
  images: StaticImageData[];
};

export type CardProduct = {
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  image: StaticImageData;
  colors: string[];
};
