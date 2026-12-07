import Image from "next/image";
import Link from "next/link";
import heroImage from "@/assets/products/court-sneaker-taupe.jpg";
import LaceMane from "@/components/LaceMane";
import StoreJsonLd from "@/components/StoreJsonLd";
import { ArrowIcon, ChatIcon, PhoneIcon, TruckIcon } from "@/components/icons";
import ProductCard from "@/components/ProductCard";
import { categories } from "@/lib/catalog";
import { products, toCard } from "@/lib/products";
import { site } from "@/lib/site";

const steps = [
  { title: "Pick your pair", body: "Choose the style, colour and size you want." },
  { title: "Send your order", body: "Checkout takes a minute. Your order arrives on our WhatsApp." },
  { title: "Pay with M-Pesa", body: "We confirm stock and delivery, then you pay." },
  { title: "We deliver", body: "To your door in Nairobi, or by courier across Kenya." },
];

const perks = [
  { icon: TruckIcon, title: "Delivery countrywide", body: "Nairobi and every county by courier." },
  { icon: PhoneIcon, title: "M-Pesa payments", body: "Pay once your order is confirmed." },
  { icon: ChatIcon, title: "Real people on WhatsApp", body: "Ask about sizes, stock or delivery." },
];

export default function Home() {
  const featured = products.filter((p) => p.featured);
  // A cover photo per category, from the first product in it
  const covers = categories.map((c) => ({ ...c, image: products.find((p) => p.category === c.slug)!.variants[0].images[0] }));

  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6 md:py-20">
          <div>
            <LaceMane className="size-24 md:size-28" />
            <h1 className="mt-8 text-5xl leading-[1.05] font-medium tracking-tight md:text-7xl">Step out with poise.</h1>
            <p className="mt-6 max-w-md text-lg text-white/70">
              Sneakers, loafers and sandals picked for the way you move. Order online, pay with M-Pesa, and we deliver across Kenya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-ink transition-opacity hover:opacity-85">
                Shop the collection <ArrowIcon />
              </Link>
              <Link href="/shop/sneakers" className="rounded-full border border-white/25 px-7 py-3.5 font-medium transition-colors hover:border-white">
                New sneakers
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <Image src={heroImage} alt="Leather court sneaker in taupe" placeholder="blur" preload fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <h2 className="text-3xl font-medium md:text-4xl">Shop by style</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {covers.map((c) => (
            <Link key={c.slug} href={`/shop/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-sand">
              <Image src={c.image} alt="" placeholder="blur" fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-2xl font-medium">{c.label}</p>
                <p className="mt-1 text-sm text-white/80">{c.blurb}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-medium md:text-4xl">Popular right now</h2>
          <Link href="/shop" className="inline-flex shrink-0 items-center gap-2 text-sm font-medium hover:underline">
            View all <ArrowIcon />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={toCard(p)} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-sand/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <h2 className="text-3xl font-medium md:text-4xl">How ordering works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="flex size-10 items-center justify-center rounded-full bg-ink text-sm font-medium text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-medium">{s.title}</h3>
                <p className="mt-1 text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3 md:px-6">
        {perks.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex gap-4">
            <Icon className="size-7 shrink-0" />
            <div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-1 text-sm text-muted">{body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Indexable copy for local search. TODO(client): delivery areas and fees. */}
      <section className="mx-auto max-w-3xl px-4 pb-20 text-center md:px-6">
        <h2 className="text-2xl font-medium">Buy shoes online in Kenya</h2>
        <p className="mt-4 text-muted">
          {site.name} is a {site.address.city} shoe store for men&apos;s sneakers, leather loafers and sandals. Visit us at{" "}
          {site.address.building} on {site.address.street} in Nairobi CBD ({site.address.unit.toLowerCase()}), or browse the collection,
          pick your size and order in minutes. Pay with M-Pesa and get your pair delivered anywhere in Kenya.
        </p>
        <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-medium underline underline-offset-4">
          Get directions to the shop
        </a>
        <StoreJsonLd />
      </section>
    </>
  );
}
