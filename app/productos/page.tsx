import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { getCatalog } from "@/shared/lib/product-lookup";
import { SearchContent } from "../buscar/SearchContent";
import { SearchPageSkeleton } from "../buscar/SearchPageSkeleton";
import { canonicalUrl, ogImageUrl } from "@/shared/configs/seo";

export const metadata: Metadata = {
  title: "Catálogo de ropa infantil usada",
  description:
    "Catálogo de ropa infantil usada en excelente estado. Filtrá por edad, categoría y género. Retiro en Avellaneda o envío a todo el país.",
  keywords: [
    "productos ropa infantil",
    "ropa infantil usada",
    "ropa segunda mano",
    "ropa niños",
    "ropa bebé",
  ],
  alternates: {
    canonical: canonicalUrl("/productos"),
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: canonicalUrl("/productos"),
    title: "Catálogo de ropa infantil usada | FENI Circular",
    description:
      "Ropa infantil usada en excelente estado. Filtrá por edad, categoría y género.",
    images: [
      {
        url: ogImageUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: "Feni Circular - Productos",
      },
    ],
  },
};

export default async function ProductsPage() {
  const catalog = await getCatalog();
  // Sin catálogo no se cachea una página vacía: se renderiza en cada request.
  if (catalog.length === 0) await connection();
  const productsUrl = canonicalUrl("/productos");
  const productsJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Catálogo de ropa infantil usada",
    description:
      "Ropa infantil usada en excelente estado. Filtrá por edad, categoría y género.",
    url: productsUrl,
    isPartOf: {
      "@type": "WebSite",
      name: "Feni Circular",
      url: canonicalUrl("/"),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
      <Suspense fallback={<SearchPageSkeleton />}>
        <SearchContent initialProducts={catalog} />
      </Suspense>
    </>
  );
}
