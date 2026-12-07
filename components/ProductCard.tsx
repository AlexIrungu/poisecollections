import Image from "next/image";
import Link from "next/link";
import type { CardProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/site";

export default function ProductCard({ product, preload = false }: { product: CardProduct; preload?: boolean }) {
  const colours = product.colors.length;
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
        <Image
          src={product.image}
          alt={`${product.name} in ${product.colors[0]}`}
          placeholder="blur"
          preload={preload}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.compareAt && (
          <span className="absolute top-3 left-3 rounded-full bg-sale px-2.5 py-1 text-xs font-medium text-white">Sale</span>
        )}
      </div>
      <h3 className="mt-3 font-medium">{product.name}</h3>
      <p className="text-sm text-muted">{colours > 1 ? `${colours} colours` : product.colors[0]}</p>
      <p className="mt-1">
        {formatPrice(product.price)}
        {product.compareAt && <s className="ml-2 text-sm text-muted">{formatPrice(product.compareAt)}</s>}
      </p>
    </Link>
  );
}
