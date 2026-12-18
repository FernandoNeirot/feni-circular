import { MetadataRoute } from "next";
import { connection } from "next/server";
import { getAllProducts } from "@/shared/serverActions/productos";
import type { Product } from "@/shared/types/product";
import { LANDINGS } from "@/shared/configs/landings";

const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || "https://fenicircular.com").replace(/\/$/, "");

function toXmlSafeUrl(url: string): string {
  return url.replace(/&/g, "&amp;");
}

function toAbsoluteImageUrl(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${baseUrl}${src.startsWith("/") ? "" : "/"}${src}`;
}

/** Fecha real de la última edición del producto; sin dato, se omite en lugar de inventarla. */
function productLastModified(product: Product): Date | undefined {
  const raw = product.updatedAt ?? product.createdAt;
  if (!raw) return undefined;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/productos`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/como-funciona-feni`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/preguntas-frecuentes`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/vende-con-nosotros`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...LANDINGS.map((landing) => ({
      url: `${baseUrl}/${landing.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
  ];

  const products = (await getAllProducts()) as (Product & { id?: string | number })[] | null;
  // Si el catálogo no se pudo leer, no cachear un sitemap sin productos.
  if (!products?.length) await connection();
  const seen = new Set<string>();
  const productEntries: MetadataRoute.Sitemap = [];
  for (const product of products ?? []) {
    const slug = product.slug ?? String(product.id ?? "").trim();
    if (!slug) continue;
    const url = toXmlSafeUrl(`${baseUrl}/producto/${encodeURIComponent(slug)}`);
    if (seen.has(url)) continue;
    seen.add(url);
    const images = (product.images?.length ? product.images : [product.image])
      .filter((img): img is string => typeof img === "string" && img.length > 0)
      .slice(0, 5)
      .map((img) => toXmlSafeUrl(toAbsoluteImageUrl(img)));
    productEntries.push({
      url,
      lastModified: productLastModified(product),
      changeFrequency: "weekly",
      priority: 0.85,
      images,
    });
  }

  return [...pages, ...productEntries];
}
