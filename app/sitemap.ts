import type { MetadataRoute } from "next";
import { categories } from "@/lib/catalog";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/shop", ...categories.map((c) => `/shop/${c.slug}`), ...products.map((p) => `/product/${p.slug}`)];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
