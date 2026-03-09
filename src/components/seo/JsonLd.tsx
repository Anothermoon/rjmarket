import { COMPANY_INFO } from "@/data";

export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.shortName,
    url: COMPANY_INFO.website,
    logo: "https://www.rjmart.net/logo.png", // Replace with actual logo URL if available
    description: COMPANY_INFO.vision,
    sameAs: [
      "https://www.rjmart.net/",
      // Add social media links here if available
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+86-020-12345678", // Example phone
      contactType: "customer service",
      areaServed: "CN",
      availableLanguage: "Chinese",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
