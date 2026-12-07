import Link from "next/link";
import { categories } from "@/lib/catalog";
import type { Product } from "@/lib/products";
import { toCard } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  title,
  intro,
  items,
  active,
}: {
  title: string;
  intro: string;
  items: Product[];
  active?: string;
}) {
  const tabs = [{ slug: undefined, label: "All" }, ...categories];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <h1 className="text-4xl font-medium md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted">{intro}</p>

      <nav aria-label="Filter by style" className="mt-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <Link
            key={t.label}
            href={t.slug ? `/shop/${t.slug}` : "/shop"}
            aria-current={t.slug === active ? "page" : undefined}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${t.slug === active ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink"}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <p className="mt-6 text-sm text-muted">{items.length} {items.length === 1 ? "style" : "styles"}</p>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p, i) => (
          <ProductCard key={p.slug} product={toCard(p)} preload={i < 2} />
        ))}
      </div>
    </section>
  );
}
