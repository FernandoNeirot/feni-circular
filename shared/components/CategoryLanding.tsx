import Link from "next/link";
import type { Metadata } from "next";
import { connection } from "next/server";
import { MapPin } from "lucide-react";
import { ProductCard } from "@/shared/components/ProductCard";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { Button } from "@/shared/components/ui/button";
import { getCatalog } from "@/shared/lib/product-lookup";
import { whatsappNumber } from "@/shared/configs/whatsapp";
import { LANDINGS, getLanding, type LandingConfig } from "@/shared/configs/landings";
import {
  LOCALE,
  SITE_NAME,
  canonicalUrl,
  localBusinessJsonLd,
  ogImageUrl,
} from "@/shared/configs/seo";

const MAX_PRODUCTS = 24;

export function buildLandingMetadata(slug: string): Metadata {
  const landing = getLanding(slug);
  const url = canonicalUrl(`/${landing.slug}`);
  const fullTitle = `${landing.metaTitle} | ${SITE_NAME}`;
  return {
    title: landing.metaTitle,
    description: landing.metaDescription,
    keywords: landing.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: LOCALE,
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description: landing.metaDescription,
      images: [{ url: ogImageUrl("/opengraph-image"), width: 1200, height: 630, alt: landing.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: landing.metaDescription,
      images: [ogImageUrl("/opengraph-image")],
    },
  };
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export async function CategoryLanding({ slug }: { slug: string }) {
  const landing: LandingConfig = getLanding(slug);
  const catalog = await getCatalog();
  // Si el catálogo no se pudo leer, no cachear una página vacía: se renderiza en cada request.
  if (catalog.length === 0) await connection();
  const selected = landing.select(catalog);
  // Disponibles primero; los vendidos al final (el orden relativo se conserva).
  const ordered = [...selected].sort((a, b) => Number(!!a.soldOut) - Number(!!b.soldOut));
  const products = ordered.slice(0, MAX_PRODUCTS);
  const url = canonicalUrl(`/${landing.slug}`);

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hola, te quería consultar por la ropa de FENI (${landing.h1})`
  )}`;

  const relatedLinks = landing.related
    .map((s) => LANDINGS.find((l) => l.slug === s))
    .filter((l): l is LandingConfig => Boolean(l));

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: landing.h1,
    description: landing.metaDescription,
    url,
    inLanguage: LOCALE,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: canonicalUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: canonicalUrl(`/producto/${encodeURIComponent(p.slug ?? String(p.id))}`),
        name: p.name,
      })),
    },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: canonicalUrl("/") },
      { "@type": "ListItem", position: 2, name: landing.h1, item: url },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: landing.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-background via-muted/30 to-background">
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />
      {landing.local ? <JsonLd data={localBusinessJsonLd()} /> : null}

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <nav aria-label="Migas de pan" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-primary hover:underline">
                Inicio
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">
              {landing.h1}
            </li>
          </ol>
        </nav>

        <header className="max-w-3xl mb-10 space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground">{landing.h1}</h1>
          <p className="text-lg text-foreground/80">{landing.intro}</p>
          {landing.local ? (
            <p className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <MapPin className="h-4 w-4" aria-hidden />
              Villa Domínico, Avellaneda · Retiro con cita previa · Envíos a todo el país
            </p>
          ) : null}
        </header>

        <section aria-labelledby="landing-products">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 id="landing-products" className="text-2xl md:text-3xl font-bold">
              {landing.productsHeading}
            </h2>
            <Button variant="outline" asChild className="rounded-full">
              <Link href={landing.filterHref}>Ver todos con filtros</Link>
            </Button>
          </div>

          {products.length > 0 ? (
            <ul
              role="list"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {products.map((product, index) => (
                <li key={product.id}>
                  <ProductCard product={product} imagePriority={index < 4} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-2xl border bg-card p-8 text-center space-y-4">
              <p className="text-foreground">
                Ahora mismo no tenemos prendas publicadas en esta categoría. Escribinos y te
                avisamos cuando lleguen novedades.
              </p>
              <Button asChild className="rounded-full">
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  Consultar por WhatsApp
                </a>
              </Button>
            </div>
          )}
        </section>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {landing.sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="text-foreground/80">
                  {text}
                </p>
              ))}
            </section>
          ))}
        </div>

        <section aria-labelledby="landing-faq" className="mt-16 max-w-3xl">
          <h2 id="landing-faq" className="text-2xl font-bold mb-4">
            Preguntas frecuentes
          </h2>
          <div className="divide-y rounded-2xl border bg-card">
            {landing.faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer list-none font-semibold text-foreground flex items-center justify-between gap-4">
                  {f.q}
                  <span aria-hidden className="text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-foreground/80">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav aria-label="Más categorías" className="mt-16">
          <h2 className="text-xl font-bold mb-4">Seguí explorando</h2>
          <ul className="flex flex-wrap gap-3">
            {relatedLinks.map((l) => (
              <li key={l.slug}>
                <Button variant="outline" asChild className="rounded-full">
                  <Link href={`/${l.slug}`}>{l.h1}</Link>
                </Button>
              </li>
            ))}
            <li>
              <Button variant="outline" asChild className="rounded-full">
                <Link href="/vende-con-nosotros">Vendé con nosotros</Link>
              </Button>
            </li>
            <li>
              <Button variant="outline" asChild className="rounded-full">
                <Link href="/como-funciona-feni">¿Cómo funciona?</Link>
              </Button>
            </li>
          </ul>
        </nav>
      </main>

      <SiteFooter whatsappHref={whatsappHref} />
    </div>
  );
}
