import type { CardProduct, CategorySlug, Variant } from "./catalog";

import buckleBlack from "@/assets/products/buckle-sandal-black.jpg";
import buckleBrown from "@/assets/products/buckle-sandal-brown.jpg";
import chunkyBurgundy from "@/assets/products/chunky-runner-burgundy.jpg";
import courtBlack from "@/assets/products/court-sneaker-black.jpg";
import courtNavy from "@/assets/products/court-sneaker-navy.jpg";
import courtTaupe from "@/assets/products/court-sneaker-taupe.jpg";
import heritageGrey from "@/assets/products/heritage-runner-grey.jpg";
import loaferBlack from "@/assets/products/loafer-black.jpg";
import loaferNavy from "@/assets/products/loafer-navy.jpg";
import loaferOlive from "@/assets/products/loafer-olive.jpg";
import midBlackCement from "@/assets/products/retro-mid-black-cement.jpg";
import midBlackGrey from "@/assets/products/retro-mid-black-grey.jpg";
import midDenim from "@/assets/products/retro-mid-denim.jpg";
import midWhiteCement from "@/assets/products/retro-mid-white-cement.jpg";
import midWhiteNavy from "@/assets/products/retro-mid-white-navy.jpg";
import retroWhiteTeal from "@/assets/products/retro-runner-white-teal.jpg";
import stitchedOlive from "@/assets/products/stitched-sandal-olive.jpg";
import suedeBlack from "@/assets/products/suede-low-black.jpg";

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  // Old price, shown struck through when set
  compareAt?: number;
  description: string;
  sizes: number[];
  variants: Variant[];
  featured?: boolean;
};

// Photos: client's WhatsApp images (2026-12-07), resized to 1200px. Names describe the style, never a third-party brand.
// TODO(client): every price and size run below is a placeholder until he confirms them.
const menSizes = [40, 41, 42, 43, 44, 45];

export const products: Product[] = [
  {
    slug: "retro-mid",
    name: "Retro Mid",
    category: "sneakers",
    price: 7000,
    description: "Padded mid-top with a cracked-print overlay and a cushioned air sole. Five colourways.",
    sizes: menSizes,
    variants: [
      { color: "Black / Cement", images: [midBlackCement] },
      { color: "White / Cement", images: [midWhiteCement] },
      { color: "White / Navy", images: [midWhiteNavy] },
      { color: "Black / Grey", images: [midBlackGrey] },
      // TODO(client): photo looks like it was taken in another shop. Confirm it's his
      { color: "Denim", images: [midDenim] },
    ],
    featured: true,
  },
  {
    slug: "court-sneaker",
    name: "Leather Court Sneaker",
    category: "sneakers",
    price: 4500,
    description: "Clean low-top in smooth leather on a chunky cupsole. Goes with jeans, chinos and suits.",
    sizes: menSizes,
    variants: [
      { color: "Taupe", images: [courtTaupe] },
      { color: "Black", images: [courtBlack] },
      { color: "Navy", images: [courtNavy] },
    ],
    featured: true,
  },
  {
    slug: "pebbled-loafer",
    name: "Pebbled Leather Loafer",
    category: "loafers",
    price: 5500,
    description: "Pebbled leather slip-on with a metal bit on the strap and a light white sole.",
    sizes: menSizes,
    variants: [
      { color: "Black", images: [loaferBlack] },
      { color: "Navy", images: [loaferNavy] },
      { color: "Olive", images: [loaferOlive] },
    ],
    featured: true,
  },
  {
    slug: "chunky-runner",
    name: "Chunky Runner",
    category: "sneakers",
    price: 6500,
    description: "Layered suede-and-mesh runner on a sculpted, cushioned sole.",
    sizes: menSizes,
    variants: [{ color: "Burgundy", images: [chunkyBurgundy] }],
    featured: true,
  },
  {
    slug: "heritage-runner",
    name: "Heritage Runner",
    category: "sneakers",
    price: 5500,
    description: "Suede-and-mesh classic runner with a soft, everyday ride.",
    sizes: menSizes,
    variants: [{ color: "Grey / Tan", images: [heritageGrey] }],
  },
  {
    slug: "retro-runner",
    name: "Retro Runner",
    category: "sneakers",
    price: 5500,
    description: "Lightweight retro running shoe with metallic overlays.",
    sizes: menSizes,
    // TODO(client): looks like an official/stock photo. Confirm or replace with his own
    variants: [{ color: "White / Teal", images: [retroWhiteTeal] }],
  },
  {
    slug: "suede-low",
    name: "Suede Skate Low",
    category: "sneakers",
    price: 5000,
    description: "Black suede low-top with a padded collar and a gum sole.",
    sizes: menSizes,
    // TODO(client): looks like an official/stock photo. Confirm or replace with his own
    variants: [{ color: "Black / Gum", images: [suedeBlack] }],
  },
  {
    slug: "buckle-sandal",
    name: "Double-Buckle Footbed Sandal",
    category: "sandals",
    price: 3500,
    description: "Two adjustable buckled straps over a contoured cork-style footbed.",
    sizes: menSizes,
    variants: [
      { color: "Brown", images: [buckleBrown] },
      { color: "Black", images: [buckleBlack] },
    ],
    featured: true,
  },
  {
    slug: "stitched-sandal",
    name: "Stitched Leather Sandal",
    category: "sandals",
    price: 4000,
    description: "Grained leather straps with contrast stitching on a padded sole.",
    sizes: menSizes,
    variants: [{ color: "Olive", images: [stitchedOlive] }],
  },
];

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function toCard(p: Product): CardProduct {
  return {
    slug: p.slug,
    name: p.name,
    price: p.price,
    compareAt: p.compareAt,
    image: p.variants[0].images[0],
    colors: p.variants.map((v) => v.color),
  };
}
