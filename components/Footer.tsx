import Image from "next/image";
import Link from "next/link";
import seal from "@/assets/brand/seal.svg";
import { site, whatsappLink } from "@/lib/site";
import { nav } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <Image src={seal} alt={`${site.name} seal`} className="size-28" />
          <p className="mt-4 max-w-xs text-sm">{site.tagline}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <p className="mb-1 font-medium text-white">Shop</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <p className="mb-1 font-medium text-white">Talk to us</p>
          <address className="not-italic">
            {site.address.unit}, {site.address.building}
            <br />
            {site.address.street}, {site.address.city}
          </address>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            Get directions
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            WhatsApp
          </a>
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a>}
          {site.email && <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>}
          {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>}
          {site.social.tiktok && <a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white">TikTok</a>}
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-8 text-xs md:px-6">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
