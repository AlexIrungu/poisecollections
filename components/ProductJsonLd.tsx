import type { Product } from "@/lib/products";
import { site } from "@/lib/site";

// schema.org ProductGroup so Google can show price, stock and photos in search results.
// Pattern from the Next.js JSON-LD guide; escaping "<" stops the JSON from ending the tag early.
export default function ProductJsonLd({ product }: { product: Product }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProductGroup",
    name: product.name,
    description: product.description,
    productGroupID: product.slug,
    variesBy: ["https://schema.org/color", "https://schema.org/size"],
    hasVariant: product.variants.map((v) => ({
      "@type": "Product",
      name: `${product.name}, ${v.color}`,
      color: v.color,
      image: v.images.map((img) => new URL(img.src, site.url).href),
      offers: {
        "@type": "Offer",
        url: new URL(`/product/${product.slug}`, site.url).href,
        priceCurrency: "KES",
        price: product.price,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: site.name },
      },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
