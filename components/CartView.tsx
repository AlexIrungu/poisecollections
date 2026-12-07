"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cart, cartTotals, useCart, type CartItem } from "@/lib/cart";
import { formatPrice, site, whatsappLink } from "@/lib/site";
import { ChatIcon, MinusIcon, PlusIcon } from "./icons";

// TODO(client): confirm delivery options and fees. Until then the fee is agreed on WhatsApp.
const deliveryOptions = ["Delivery within Nairobi", "Courier outside Nairobi", "Pick up at the shop (Superior Arcade, shop 110)"];

const field = "mt-1.5 w-full rounded-sm border border-ink/15 bg-white px-3.5 py-3 outline-none focus:border-ink";

function orderMessage(items: CartItem[], subtotal: number, form: FormData) {
  const lines = items.map((i) => `• ${i.qty} × ${i.name} (${i.color}, size ${i.size}) – ${formatPrice(i.price * i.qty)}`);
  const note = String(form.get("notes") ?? "").trim();
  return [
    `Hi ${site.name}, I'd like to place an order:`,
    "",
    ...lines,
    "",
    `Subtotal: ${formatPrice(subtotal)} (plus delivery)`,
    "",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    `Delivery: ${form.get("delivery")}`,
    `Location: ${form.get("location")}`,
    ...(note ? [`Notes: ${note}`] : []),
  ].join("\n");
}

export default function CartView() {
  const items = useCart();
  const { count, subtotal } = cartTotals(items);
  const [sentTo, setSentTo] = useState<string | null>(null);

  function checkout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = whatsappLink(orderMessage(items, subtotal, new FormData(e.currentTarget)));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentTo(url);
    cart.clear();
  }

  if (sentTo) {
    return (
      <div className="mt-10 max-w-xl rounded-sm border border-ink/10 bg-white p-8">
        <h2 className="text-2xl font-medium">Almost done: send the message</h2>
        <p className="mt-3 text-muted">
          Your order opened in WhatsApp. Press send there and we&apos;ll confirm stock, delivery and the M-Pesa payment details.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={sentTo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-white">
            <ChatIcon /> WhatsApp didn&apos;t open? Tap here
          </a>
          <Link href="/shop" className="rounded-full border border-ink/15 px-6 py-3 font-medium hover:border-ink">
            Keep shopping
          </Link>
        </div>
      </div>
    );
  }

  if (count === 0) {
    return (
      <div className="mt-10">
        <p className="text-muted">Your cart is empty.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-white">
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_420px]">
      <ul className="divide-y divide-ink/10 border-y border-ink/10">
        {items.map((i) => {
          const key = { slug: i.slug, color: i.color, size: i.size };
          return (
            <li key={`${i.slug}-${i.color}-${i.size}`} className="flex gap-4 py-5">
              <Link href={`/product/${i.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-sm bg-sand md:size-28">
                <Image src={i.image} alt="" fill sizes="112px" className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link href={`/product/${i.slug}`} className="font-medium hover:underline">{i.name}</Link>
                    <p className="text-sm text-muted">{i.color} · Size {i.size}</p>
                  </div>
                  <p className="font-medium">{formatPrice(i.price * i.qty)}</p>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-ink/15">
                    <button type="button" onClick={() => cart.setQty(key, i.qty - 1)} aria-label="One less" className="p-2.5">
                      <MinusIcon />
                    </button>
                    <span className="w-6 text-center text-sm" aria-live="polite">{i.qty}</span>
                    <button type="button" onClick={() => cart.setQty(key, i.qty + 1)} aria-label="One more" className="p-2.5">
                      <PlusIcon />
                    </button>
                  </div>
                  <button type="button" onClick={() => cart.setQty(key, 0)} className="text-sm text-muted underline hover:text-ink">
                    Remove
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <form onSubmit={checkout} className="h-fit rounded-sm border border-ink/10 bg-white p-6">
        <h2 className="text-xl font-medium">Checkout</h2>
        <dl className="mt-4 space-y-2 border-b border-ink/10 pb-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal ({count} {count === 1 ? "pair" : "pairs"})</dt>
            <dd className="font-medium">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Delivery</dt>
            <dd>Confirmed on WhatsApp</dd>
          </div>
        </dl>

        <div className="mt-5 space-y-4 text-sm">
          <label className="block">
            Full name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="block">
            Phone (M-Pesa number)
            <input name="phone" required type="tel" autoComplete="tel" placeholder="07XX XXX XXX" pattern="[0-9 +]{9,15}" className={field} />
          </label>
          <label className="block">
            Delivery
            <select name="delivery" required className={field}>
              {deliveryOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="block">
            Town / area and landmark
            <input name="location" required placeholder="e.g. Kilimani, near Yaya Centre" className={field} />
          </label>
          <label className="block">
            Notes <span className="text-muted">(optional)</span>
            <textarea name="notes" rows={2} className={field} />
          </label>
        </div>

        <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-white transition-opacity hover:opacity-85">
          <ChatIcon /> Send order on WhatsApp
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          No payment yet. We confirm your order first, then you pay with M-Pesa.
        </p>
      </form>
    </div>
  );
}
