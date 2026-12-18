import { cache } from "react";
import { getAllProducts, getAllProductsFresh } from "@/shared/serverActions/productos";
import type { Product } from "@/shared/types/product";

export type PublicProduct = Product & { id: string };

/** Catálogo público (caché de 1 h), compartido entre `generateMetadata` y la página en el mismo request. */
export const getCatalog = cache(async (): Promise<PublicProduct[]> => {
  const products = await getAllProducts();
  return Array.isArray(products) ? (products as PublicProduct[]) : [];
});

function bySlug(list: PublicProduct[], slug: string): PublicProduct | null {
  return list.find((p) => (p.slug ?? String(p.id)) === slug) ?? null;
}

/**
 * Busca un producto por slug. Si no está en el catálogo cacheado (p. ej. recién creado),
 * reintenta una vez sin caché antes de darlo por inexistente.
 */
export const findProductBySlug = cache(async (slug: string): Promise<PublicProduct | null> => {
  const cached = bySlug(await getCatalog(), slug);
  if (cached) return cached;
  const fresh = await getAllProductsFresh();
  return Array.isArray(fresh) ? bySlug(fresh as PublicProduct[], slug) : null;
});
