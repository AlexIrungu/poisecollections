import Link from "next/link";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";
import CartLink from "./CartLink";
import LaceMane from "./LaceMane";

export const nav = [
  { href: "/shop", label: "Shop all" },
  ...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.label })),
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2.5 md:px-6">
        <Link href="/" aria-label={site.name} className="flex items-center gap-2.5">
          <LaceMane className="size-11" />
          <span className="leading-none">
            <span className="block font-serif text-[1.7rem] font-semibold">Poise</span>
            <span className="mt-1 block border-t border-white/60 pt-1 text-[0.55rem] tracking-[0.5em]">COLLECTIONS</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-sm md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/70 transition-colors hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <CartLink />
      </div>
      <nav aria-label="Categories" className="flex gap-6 overflow-x-auto border-t border-white/10 px-4 py-2 text-sm md:hidden">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="shrink-0 text-white/70 hover:text-white">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
