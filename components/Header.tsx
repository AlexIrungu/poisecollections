import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo-white.png";
import { categories } from "@/lib/catalog";
import { site } from "@/lib/site";
import CartLink from "./CartLink";

export const nav = [
  { href: "/shop", label: "Shop all" },
  ...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.label })),
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-2.5 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image src={logo} alt="" className="size-11 object-contain" preload />
          <span className="text-lg font-medium tracking-wide">{site.name}</span>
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
