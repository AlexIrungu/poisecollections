"use client";

import Link from "next/link";
import { cartTotals, useCart } from "@/lib/cart";
import { BagIcon } from "./icons";

export default function CartLink() {
  const { count } = cartTotals(useCart());
  return (
    <Link href="/cart" className="relative flex items-center gap-2 rounded-full px-3 py-2 text-sm hover:bg-white/10">
      <BagIcon />
      <span className="sr-only md:not-sr-only">Cart</span>
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-white text-xs font-semibold text-ink md:static">
          {count}
        </span>
      )}
    </Link>
  );
}
