import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop all shoes",
  description: "Sneakers, loafers and sandals with delivery across Kenya. Pay with M-Pesa.",
};

export default function ShopPage() {
  return (
    <ProductGrid
      title="Shop all"
      intro="Every style we have in stock. Pick a pair, choose your size and order in minutes."
      items={products}
    />
  );
}
