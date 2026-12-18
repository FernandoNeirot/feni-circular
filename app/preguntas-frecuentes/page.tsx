import type { Metadata } from "next";
import FAQPageClient from "./page.client";
import { faqSections } from "./faq-data";
import { canonicalUrl, ogImageUrl, SITE_NAME } from "@/shared/configs/seo";

export const metadata: Metadata = {
  title: "Preguntas frecuentes sobre compras y envíos",
  description:
    "Respuestas sobre compras, envíos, cambios, calidad de prendas y cómo vender con FENI Circular.",
  keywords: [
    "preguntas frecuentes feni",
    "faq ropa infantil circular",
    "envíos ropa infantil usada",
    "cambios y devoluciones ropa infantil",
    "vender ropa infantil usada",
  ],
  alternates: {
    canonical: canonicalUrl("/preguntas-frecuentes"),
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: canonicalUrl("/preguntas-frecuentes"),
    title: `Preguntas Frecuentes | ${SITE_NAME}`,
    description:
      "Todo lo que necesitás saber antes de comprar o vender en FENI Circular.",
    images: [
      {
        url: ogImageUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Preguntas Frecuentes`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Preguntas Frecuentes | ${SITE_NAME}`,
    description:
      "Consultá envíos, pagos, cambios, calidad de prendas y más en FENI Circular.",
    images: [ogImageUrl("/opengraph-image")],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function FAQPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqSections.flatMap((section) =>
      section.questions.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      }))
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <FAQPageClient />
    </>
  );
}
