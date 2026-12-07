import { site } from "@/lib/site";

// schema.org ShoeStore for the home page: address + map pin so Google can tie the site to the shop.
// TODO(client): openingHours once he gives them.
export default function StoreJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ShoeStore",
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.unit}, ${site.address.building}, ${site.address.street}`,
      addressLocality: site.address.city,
      addressCountry: "KE",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
