import { site, siteUrl } from "@/lib/site";

export function JsonLd() {
  const url = siteUrl();
  const data = {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url,
    email: site.email,
    telephone: site.phones.map((p) => p.e164),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed: "IN",
    sameAs: [site.linkedin, site.instagram],
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.e164,
      email: site.email,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    })),
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to avoid closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
