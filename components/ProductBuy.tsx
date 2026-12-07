"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cart } from "@/lib/cart";
import type { Variant } from "@/lib/catalog";
import { formatPrice, whatsappLink } from "@/lib/site";
import { ChatIcon } from "./icons";

type Props = {
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  description: string;
  sizes: number[];
  variants: Variant[];
};

export default function ProductBuy({ slug, name, price, compareAt, description, sizes, variants }: Props) {
  const [variantIndex, setVariantIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState<number | null>(null);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);

  const variant = variants[variantIndex];
  const image = variant.images[imageIndex] ?? variant.images[0];

  function pickVariant(i: number) {
    setVariantIndex(i);
    setImageIndex(0);
    setAdded(false);
  }

  function addToCart() {
    if (size === null) {
      setNeedSize(true);
      return;
    }
    cart.add({ slug, name, price, color: variant.color, size, image: variant.images[0] });
    setAdded(true);
  }

  const askMessage = `Hi, is the ${name} (${variant.color}${size ? `, size ${size}` : ""}) available?`;

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div>
        <div className="relative aspect-square overflow-hidden rounded-sm bg-sand">
          <Image
            key={image.src}
            src={image}
            alt={`${name} in ${variant.color}`}
            placeholder="blur"
            preload
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        {variant.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {variant.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setImageIndex(i)}
                aria-label={`Photo ${i + 1}`}
                className={`relative size-20 overflow-hidden rounded-sm ${i === imageIndex ? "ring-2 ring-ink" : "opacity-70"}`}
              >
                <Image src={img} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <h1 className="text-3xl font-medium md:text-4xl">{name}</h1>
        <p className="mt-3 text-2xl">
          {formatPrice(price)}
          {compareAt && <s className="ml-3 text-lg text-muted">{formatPrice(compareAt)}</s>}
        </p>
        <p className="mt-5 text-muted">{description}</p>

        <fieldset className="mt-8">
          <legend className="text-sm font-medium">
            Colour: <span className="font-normal text-muted">{variant.color}</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {variants.map((v, i) => (
              <button
                key={v.color}
                type="button"
                onClick={() => pickVariant(i)}
                aria-pressed={i === variantIndex}
                aria-label={v.color}
                className={`relative size-16 overflow-hidden rounded-sm bg-sand ${i === variantIndex ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : "opacity-80 hover:opacity-100"}`}
              >
                <Image src={v.images[0]} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          {/* TODO(client): add a size guide once he confirms his sizing */}
          <legend className="text-sm font-medium">Size (EU)</legend>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setNeedSize(false);
                  setAdded(false);
                }}
                aria-pressed={s === size}
                className={`rounded-sm border py-2.5 text-sm transition-colors ${s === size ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink"}`}
              >
                {s}
              </button>
            ))}
          </div>
          {needSize && (
            <p role="alert" className="mt-2 text-sm text-sale">
              Pick your size first.
            </p>
          )}
        </fieldset>

        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={addToCart}
            className="rounded-full bg-ink px-6 py-3.5 font-medium text-white transition-opacity hover:opacity-85"
          >
            Add to cart
          </button>
          {added && (
            <p role="status" className="text-center text-sm">
              Added to your cart.{" "}
              <Link href="/cart" className="font-medium underline">
                View cart & checkout
              </Link>
            </p>
          )}
          <a
            href={whatsappLink(askMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 font-medium transition-colors hover:border-ink"
          >
            <ChatIcon />
            Ask about this pair on WhatsApp
          </a>
        </div>

        <ul className="mt-8 space-y-2 border-t border-ink/10 pt-6 text-sm text-muted">
          {/* TODO(client): confirm delivery areas, times and fees, and his exchange policy */}
          <li>Delivery in Nairobi and across Kenya.</li>
          <li>Pay with M-Pesa when your order is confirmed.</li>
          <li>Wrong size? Talk to us on WhatsApp.</li>
        </ul>
      </div>
    </div>
  );
}
