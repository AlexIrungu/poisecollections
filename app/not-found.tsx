import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-4xl font-medium">Page not found</h1>
      <p className="mt-3 text-muted">That pair may have sold out, or the link is wrong.</p>
      <Link href="/shop" className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 font-medium text-white">
        Shop the collection
      </Link>
    </section>
  );
}
