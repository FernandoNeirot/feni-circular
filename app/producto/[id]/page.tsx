import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findProductBySlug } from "@/shared/lib/product-lookup";
import ProductDetailClient from "./page.client";

const SITE_NAME = "FENI - Ropa Infantil Circular";
const DEFAULT_DESCRIPTION =
  "Ropa infantil circular de excelente calidad. Segunda vida, calidad excepcional.";

function ensureUrlWithScheme(url: string): string {
  const trimmed = url.replace(/\/$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function getBaseUrl(): string {
  return ensureUrlWithScheme(process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000");
}

function oneYearFromNow(): string {
  return new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id: slug } = await params;
  const product = await findProductBySlug(slug);

  if (!product) {
    return {
      title: "Producto no encontrado",
      robots: { index: false, follow: false },
    };
  }

  // El template del layout agrega " | FENI Circular".
  const size = product.size?.trim();
  const title = `${product.name.trim()}${size ? ` - Talle ${size}` : ""}, ropa infantil usada`;
  const description =
    (product.description?.slice(0, 160) ?? DEFAULT_DESCRIPTION).trim() || DEFAULT_DESCRIPTION;
  const canonicalUrl = `${getBaseUrl()}/producto/${encodeURIComponent(product.slug ?? String(product.id))}`;

  const firstImage = product.image ?? product.images?.[0];
  const imageUrl =
    typeof firstImage === "string" && firstImage.startsWith("http")
      ? firstImage
      : firstImage
        ? `${getBaseUrl()}${firstImage.startsWith("/") ? "" : "/"}${firstImage}`
        : `${getBaseUrl()}/opengraph-image`;
  const otherMeta: Record<string, string> = {
    /* Open Graph product: moneda ISO explícita (evita que Google asuma USD) */
    "product:price:currency": "ARS",
    "product:availability": product.soldOut ? "out of stock" : "in stock",
    "product:condition": "used",
  };
  if (product.price != null) {
    otherMeta["product:price:amount"] = String(product.price);
  }

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "es_AR",
      url: canonicalUrl,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    other: otherMeta,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: slug } = await params;
  const initialProduct = await findProductBySlug(slug);
  if (!initialProduct) notFound();
  const canonicalUrl = `${getBaseUrl()}/producto/${encodeURIComponent(initialProduct.slug ?? String(initialProduct.id))}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: initialProduct.name,
    description: initialProduct.description || DEFAULT_DESCRIPTION,
    image: (initialProduct.images?.length ? initialProduct.images : [initialProduct.image])
      .filter((img): img is string => typeof img === "string" && img.length > 0)
      .map((img) =>
        img.startsWith("http") ? img : `${getBaseUrl()}${img.startsWith("/") ? "" : "/"}${img}`
      ),
    sku: String(initialProduct.id ?? slug),
    category: initialProduct.category,
    brand: initialProduct.brand
      ? {
          "@type": "Brand",
          name: initialProduct.brand,
        }
      : undefined,
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "ARS",
      price: initialProduct.price,
      priceValidUntil: oneYearFromNow(),
      availability: initialProduct.soldOut
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      itemCondition: "https://schema.org/UsedCondition",
      eligibleRegion: {
        "@type": "Country",
        name: "AR",
      },
      seller: {
        "@type": "Organization",
        name: "FENI Circular",
        url: getBaseUrl(),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Villa Domínico, Avellaneda",
          addressRegion: "Buenos Aires",
          addressCountry: "AR",
        },
      },
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: `${getBaseUrl()}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Productos",
        item: `${getBaseUrl()}/productos`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: initialProduct.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailClient slug={slug} initialProduct={initialProduct} />
    </>
  );
}
