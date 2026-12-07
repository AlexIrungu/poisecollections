import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBuy from "@/components/ProductBuy";
import ProductCard from "@/components/ProductCard";
import ProductJsonLd from "@/components/ProductJsonLd";
import { categories } from "@/lib/catalog";
import { findProduct, products, toCard } from "@/lib/products";

// Only these slugs exist. Also required for the static GitHub Pages export.
export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  const cover = product.variants[0].images[0];
  return {
    title: product.name,
    description: `${product.description} Available in ${product.variants.map((v) => v.color).join(", ")}. Order online, delivery across Kenya.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { images: [{ url: cover.src, width: cover.width, height: cover.height }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.category)!;
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
      <ProductJsonLd product={product} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop/${category.slug}`} className="hover:text-ink">{category.label}</Link>
      </nav>

      <ProductBuy
        slug={product.slug}
        name={product.name}
        price={product.price}
        compareAt={product.compareAt}
        description={product.description}
        sizes={product.sizes}
        variants={product.variants}
      />

      {related.length > 0 && (
        <section className="mt-20 border-t border-ink/10 pt-12">
          <h2 className="text-2xl font-medium md:text-3xl">More {category.label.toLowerCase()}</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={toCard(p)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
