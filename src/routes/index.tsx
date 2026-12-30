import { createFileRoute } from "@tanstack/react-router";
import { HomePage, faq } from "@/components/site/home-page";
import { pageHead, SITE_ORIGIN } from "@/lib/site-meta";

const TITLE = "Margot Hubert — Diététicienne nutritionniste à Retonfey";
const DESCRIPTION =
  "Margot Hubert, diététicienne nutritionniste à Retonfey, près de Metz. Accompagnement bienveillant pour la perte de poids, les troubles du comportement alimentaire et les maladies chroniques.";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: "Margot Hubert",
      inLanguage: "fr-FR",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_ORIGIN}/#cabinet`,
      name: "Margot Hubert",
      description: "Diététicienne nutritionniste",
      url: `${SITE_ORIGIN}/`,
      image: `${SITE_ORIGIN}/og.jpg`,
      telephone: "+33642953329",
      email: "margothubertdiet@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "10 bis rue de Metz",
        postalCode: "57645",
        addressLocality: "Retonfey",
        addressCountry: "FR",
      },
      location: {
        "@type": "Place",
        name: "Maison Communale de Retonfey",
        address: {
          "@type": "PostalAddress",
          streetAddress: "10 bis rue de Metz",
          postalCode: "57645",
          addressLocality: "Retonfey",
          addressCountry: "FR",
        },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_ORIGIN}/#faq`,
      url: `${SITE_ORIGIN}/`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: [...item.paragraphs, item.closing].filter(Boolean).join("\n\n"),
        },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({ title: TITLE, description: DESCRIPTION, path: "/", type: "website" }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(homeJsonLd) }],
  }),
  component: HomePage,
});
