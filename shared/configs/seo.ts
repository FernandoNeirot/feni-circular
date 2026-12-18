/** Ensures the base URL has a scheme (https://) for use with new URL() and metadata. */
function ensureUrlWithScheme(url: string): string {
  const trimmed = url.replace(/\/$/, "");
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

export const SITE_NAME = "FENI Circular";
export const SITE_DESCRIPTION =
  "Ropa circular infantil en Avellaneda: prendas usadas en excelente estado y con medidas reales. Retiro en Villa Domínico o envío a todo el país.";
export const HOME_TITLE = "Ropa circular infantil en Avellaneda | FENI Circular";
export const SITE_KEYWORDS = [
  "ropa circular Avellaneda",
  "ropa infantil Avellaneda",
  "ropa niños Avellaneda",
  "ropa niñas Avellaneda",
  "ropa niños usada",
  "ropa niñas usada",
  "Ropa Infantil Circular",
  "ropa infantil usada",
  "ropa infantil segunda mano",
  "ropa infantil circular",
  "ropa infantil sostenible",
  "ropa infantil Argentina",
  "ropa niños usada",
  "ropa niña usada",
  "economía circular infantil",
  "comprar ropa infantil",
  "vender ropa infantil",
  "consignación ropa infantil",
  "ropa usada CABA",
  "ropa bebé segunda mano",
  "moda infantil sostenible",
  "segunda vida ropa",
  "feni circular",
  "FENI",
];
export const LOCALE = "es_AR";
export const TWITTER_HANDLE = "@feni.kids";

export function getBaseUrl(): string {
  if (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_BASE_URL) {
    return ensureUrlWithScheme(process.env.NEXT_PUBLIC_BASE_URL);
  }
  return ensureUrlWithScheme(BASE_URL);
}

export function canonicalUrl(path: string): string {
  const base = getBaseUrl();
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

export const DEFAULT_OG_IMAGE = "/opengraph-image";

export function ogImageUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  return canonicalUrl(pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`);
}

/** Zona donde se retira en persona (con cita previa). No hay dirección pública. */
export const LOCAL_AREA = {
  locality: "Villa Domínico",
  city: "Avellaneda",
  region: "Buenos Aires",
  country: "AR",
} as const;

export const SITE_PHONE = "+54-11-3315-0864";

/** Datos estructurados de negocio local (ClothingStore) para Avellaneda. Sin dirección de calle: se atiende con cita previa. */
export function localBusinessJsonLd() {
  const base = getBaseUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${base}/#localbusiness`,
    name: SITE_NAME,
    url: base,
    image: ogImageUrl("/opengraph-image"),
    logo: `${base}/images/feni-logo.png`,
    telephone: SITE_PHONE,
    description:
      "Tienda de ropa infantil circular en Avellaneda: ropa usada de niños y niñas en excelente estado. Retiro con cita previa en Villa Domínico y envíos a todo el país.",
    address: {
      "@type": "PostalAddress",
      addressLocality: `${LOCAL_AREA.locality}, ${LOCAL_AREA.city}`,
      addressRegion: LOCAL_AREA.region,
      addressCountry: LOCAL_AREA.country,
    },
    areaServed: [
      { "@type": "City", name: "Avellaneda" },
      { "@type": "Place", name: "Villa Domínico" },
      { "@type": "AdministrativeArea", name: "Gran Buenos Aires" },
      { "@type": "Country", name: "Argentina" },
    ],
    sameAs: ["https://www.instagram.com/fenicircular/"],
  };
}
