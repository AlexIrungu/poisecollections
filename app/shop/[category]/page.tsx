import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import { categories } from "@/lib/catalog";
import { products } from "@/lib/products";

function findCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

// Only these slugs exist. Also required for the static GitHub Pages export.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[category]">): Promise<Metadata> {
  const category = findCategory((await params).category);
  if (!category) return {};
  return {
    title: `${category.label} in Kenya`,
    description: `Shop ${category.label.toLowerCase()} online. ${category.blurb} Pay with M-Pesa, delivery across Kenya.`,
  };
}

export default async function CategoryPage({ params }: PageProps<"/shop/[category]">) {
  const category = findCategory((await params).category);
  if (!category) notFound();

  return (
    <ProductGrid
      title={category.label}
      intro={category.blurb}
      items={products.filter((p) => p.category === category.slug)}
      active={category.slug}
    />
  );
}
