"use client";

import type { StaticImageData } from "next/image";
import { useSyncExternalStore } from "react";

// The cart lives in localStorage so the store works as a static export (no server, no accounts).
// Name, price and image are copied in when the item is added, so cart/checkout never import lib/products.ts.
export type CartItem = {
  slug: string;
  name: string;
  price: number;
  color: string;
  size: number;
  qty: number;
  // Stored whole so next/image keeps width/height/blur and the GitHub Pages basePath
  image: StaticImageData;
};

const KEY = "poise-cart:v1";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

function read(): CartItem[] {
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function write(items: CartItem[]) {
  cache = items;
  localStorage.setItem(KEY, JSON.stringify(items));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keep several open tabs in step.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

type Key = Pick<CartItem, "slug" | "color" | "size">;
const same = (a: CartItem, k: Key) => a.slug === k.slug && a.color === k.color && a.size === k.size;

export const cart = {
  add(item: Omit<CartItem, "qty">, qty = 1) {
    const items = read();
    const existing = items.find((i) => same(i, item));
    write(
      existing
        ? items.map((i) => (i === existing ? { ...i, qty: i.qty + qty } : i))
        : [...items, { ...item, qty }],
    );
  },
  setQty(key: Key, qty: number) {
    write(
      qty <= 0
        ? read().filter((i) => !same(i, key))
        : read().map((i) => (same(i, key) ? { ...i, qty } : i)),
    );
  },
  clear() {
    write([]);
  },
};

export function cartTotals(items: CartItem[]) {
  return {
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
  };
}
