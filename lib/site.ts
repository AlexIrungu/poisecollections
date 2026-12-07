// Every TODO(client) waits on the client's answers. Never replace one with a guessed value.

export const site = {
  name: "Poise Collections",
  tagline: "Sneakers, loafers and sandals, delivered across Kenya.",
  // TODO(client): shop location / pickup point and areas delivered to
  location: "Nairobi, Kenya",
  // TODO: no domain yet. Drives metadataBase, canonicals, the sitemap and product structured data
  url: "http://localhost:3000",
  // Given by Alex 2026-12-07; the number is his WhatsApp Business account. wa.me needs international format without "+".
  whatsapp: "254717787755" as string | null,
  phone: "+254 717 787 755" as string | null,
  email: "poisecollection254@gmail.com" as string | null,
  social: {
    // TODO(client)
    instagram: null as string | null,
    tiktok: null as string | null,
  },
};

export function whatsappLink(message = `Hi ${site.name}, I'd like to order a pair.`) {
  const text = encodeURIComponent(message);
  // Without a number wa.me opens the share picker instead of a chat: fine for the demo, not for launch.
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${text}` : `https://wa.me/?text=${text}`;
}

const kes = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", maximumFractionDigits: 0 });

export function formatPrice(amount: number) {
  return kes.format(amount);
}
