import { EMAIL, FOUNDER, SITE_NAME, SITE_URL, SOCIALS } from "../config";
import { services } from "./content";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/redsheel-mark-512.png`,
  email: EMAIL,
  founder: { "@type": "Person", name: FOUNDER },
  sameAs: [SOCIALS.x, SOCIALS.linkedin].filter(Boolean),
};

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

// One Service per service. No Offer, since prices aren't on the site.
export const serviceSchemas = services.map((service) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  description: service.body.join(" "),
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: "Worldwide",
}));
