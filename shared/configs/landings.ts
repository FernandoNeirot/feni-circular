import type { Product } from "@/shared/types/product";

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingSection {
  title: string;
  paragraphs: string[];
}

export interface LandingConfig {
  /** Ruta sin barra inicial (ej. `ropa-ninas`). */
  slug: string;
  /** Título de la pestaña SIN marca: el template del layout agrega " | FENI Circular". */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  intro: string;
  /** Texto corto sobre la grilla de productos. */
  productsHeading: string;
  /** Qué productos muestra y en qué orden (disponibles primero se resuelve en el componente). */
  select: (products: Product[]) => Product[];
  /** Destino de «Ver todos con filtros». */
  filterHref: string;
  /** Muestra el bloque de zona/retiro y agrega datos de negocio local. */
  local: boolean;
  sections: LandingSection[];
  faqs: LandingFaq[];
  /** Slugs de otras landings para enlazar entre sí. */
  related: string[];
}

function genderFirst(products: Product[], gender: "niña" | "niño"): Product[] {
  const own = products.filter((p) => p.gender === gender);
  const unisex = products.filter((p) => p.gender === "unisex");
  return [...own, ...unisex];
}

const SHIPPING_FAQ: LandingFaq = {
  q: "¿Hacen envíos?",
  a: "Sí. Enviamos a todo el país con Correo Argentino. En CABA y GBA tarda entre 2 y 4 días hábiles y en el interior entre 4 y 7. Te pasamos el código de seguimiento por WhatsApp.",
};

const PICKUP_FAQ: LandingFaq = {
  q: "¿Puedo retirar en Avellaneda?",
  a: "Sí, podés acercarte con cita previa a Villa Domínico, Avellaneda. Coordinamos el día y el horario por WhatsApp y podés pagar en efectivo en el retiro.",
};

const STATE_FAQ: LandingFaq = {
  q: "¿En qué estado está la ropa?",
  a: "Cada prenda se revisa una por una, se higieniza y se mide. Las fotos son reales y la descripción detalla el estado, para que sepas exactamente qué vas a recibir.",
};

export const LANDINGS: LandingConfig[] = [
  {
    slug: "ropa-ninas",
    metaTitle: "Ropa de niñas en Avellaneda: usada y circular",
    metaDescription:
      "Ropa de niñas usada en excelente estado: vestidos, abrigos, remeras y más. Medidas reales, fotos reales. Retiro en Avellaneda o envío a todo el país.",
    keywords: [
      "ropa niñas",
      "ropa de niñas usada",
      "ropa niñas Avellaneda",
      "ropa de nena usada",
      "ropa infantil circular niñas",
    ],
    h1: "Ropa de niñas usada y circular",
    intro:
      "Prendas de niñas en excelente estado, revisadas, higienizadas y medidas una por una. Ropa que todavía tiene mucha vida por delante, a precios mucho más accesibles que en una tienda nueva. Retirás en Avellaneda o te la enviamos a donde estés.",
    productsHeading: "Ropa de niñas disponible",
    select: (products) => genderFirst(products, "niña"),
    filterHref: "/productos?gender=ni%C3%B1a",
    local: true,
    sections: [
      {
        title: "Por qué comprar ropa de niñas usada",
        paragraphs: [
          "Las niñas crecen rápido y muchas prendas se usan muy pocas veces. Elegir ropa usada en buen estado te permite renovar el placard sin gastar de más y alargar la vida de cada prenda.",
          "En FENI seleccionamos solo prendas en excelente estado. Cada una tiene fotos reales y medidas reales, así no te equivocás de talle comprando online.",
        ],
      },
      {
        title: "Cómo elegir el talle",
        paragraphs: [
          "Cada publicación indica el talle, el rango de edad y las medidas en centímetros. Comparalas con una prenda que ya le quede bien a tu hija y listo. Si tenés dudas, escribinos por WhatsApp y te ayudamos.",
        ],
      },
    ],
    faqs: [STATE_FAQ, PICKUP_FAQ, SHIPPING_FAQ],
    related: ["ropa-ninos", "ropa-infantil-avellaneda", "ropa-circular-avellaneda"],
  },
  {
    slug: "ropa-ninos",
    metaTitle: "Ropa de niños en Avellaneda: usada y circular",
    metaDescription:
      "Ropa de niños usada en excelente estado: pantalones, buzos, abrigos y más. Medidas reales, fotos reales. Retiro en Avellaneda o envío a todo el país.",
    keywords: [
      "ropa niños",
      "ropa de niños usada",
      "ropa niños Avellaneda",
      "ropa de nene usada",
      "ropa infantil circular niños",
    ],
    h1: "Ropa de niños usada y circular",
    intro:
      "Ropa de niños en excelente estado, lista para seguir usándose. Pantalones, buzos, remeras y abrigos revisados, higienizados y medidos uno por uno. Retirás en Avellaneda o la recibís en tu casa.",
    productsHeading: "Ropa de niños disponible",
    select: (products) => genderFirst(products, "niño"),
    filterHref: "/productos?gender=ni%C3%B1o",
    local: true,
    sections: [
      {
        title: "Ropa resistente para chicos que no paran",
        paragraphs: [
          "La ropa de los chicos se gasta y se les queda chica enseguida. Comprar usado te deja renovar el guardarropa con prendas que ya demostraron que aguantan, a una fracción del precio de una nueva.",
          "Antes de publicar, inspeccionamos cada prenda en detalle. Lo que no está en condiciones, no sale a la venta.",
        ],
      },
      {
        title: "Medidas reales para acertar el talle",
        paragraphs: [
          "Los talles varían mucho entre marcas. Por eso cada prenda tiene sus medidas en centímetros: comparalas con una que ya le quede bien a tu hijo y evitás cambios y devoluciones.",
        ],
      },
    ],
    faqs: [STATE_FAQ, PICKUP_FAQ, SHIPPING_FAQ],
    related: ["ropa-ninas", "ropa-infantil-avellaneda", "ropa-circular-avellaneda"],
  },
  {
    slug: "ropa-infantil-avellaneda",
    metaTitle: "Ropa infantil en Avellaneda: usada en buen estado",
    metaDescription:
      "Ropa infantil en Avellaneda: prendas usadas en excelente estado, de 2 a 16 años. Retiro con cita previa en Villa Domínico o envío a todo el país.",
    keywords: [
      "ropa infantil usada Avellaneda",
      "ropa infantil Avellaneda",
      "ropa infantil usada",
      "ropa usada Villa Domínico",
    ],
    h1: "Ropa infantil en Avellaneda",
    intro:
      "Ropa infantil de 2 a 16 años en excelente estado y a buen precio. Si vivís en Avellaneda, Villa Domínico o alrededores, podés retirar con cita previa; si no, te la enviamos a todo el país.",
    productsHeading: "Últimas prendas de ropa infantil",
    select: (products) => products,
    filterHref: "/productos",
    local: true,
    sections: [
      {
        title: "Retiro en Villa Domínico, Avellaneda",
        paragraphs: [
          "Si preferís ver las prendas en persona, coordinamos una cita en Villa Domínico, Avellaneda. Escribinos por WhatsApp, elegimos día y horario y retirás tu compra. Podés pagar en efectivo en el retiro.",
          "También podés comprar desde casa: elegís en la web, coordinamos por WhatsApp y recibís con Correo Argentino.",
        ],
      },
      {
        title: "Ropa para todas las edades",
        paragraphs: [
          "Tenemos ropa infantil de 2 a 6 años, de 7 a 12 años y de 13 a 16 años. Podés filtrar por edad, categoría y género desde el catálogo completo.",
        ],
      },
    ],
    faqs: [PICKUP_FAQ, STATE_FAQ, SHIPPING_FAQ],
    related: ["ropa-ninas", "ropa-ninos", "ropa-circular-avellaneda"],
  },
  {
    slug: "ropa-circular-avellaneda",
    metaTitle: "Ropa circular infantil en Avellaneda: comprá y vendé",
    metaDescription:
      "Ropa circular infantil en Avellaneda: comprá prendas usadas en excelente estado o vendé la que ya no usan. Retiro en Villa Domínico y envíos a todo el país.",
    keywords: [
      "ropa circular Avellaneda",
      "moda circular Avellaneda",
      "ropa infantil segunda mano Avellaneda",
      "consignación ropa infantil Avellaneda",
      "vender ropa infantil Avellaneda",
    ],
    h1: "Ropa circular infantil en Avellaneda",
    intro:
      "FENI es una tienda de ropa circular infantil con base en Villa Domínico, Avellaneda. Le damos una segunda vida a ropa infantil en excelente estado: vos comprás más barato y la ropa no termina en la basura.",
    productsHeading: "Ropa circular disponible ahora",
    select: (products) => products,
    filterHref: "/productos",
    local: true,
    sections: [
      {
        title: "Qué es la ropa circular",
        paragraphs: [
          "La ropa circular es ropa que circula: se usa, se recupera y vuelve a usarse en lugar de descartarse. En ropa infantil tiene todo el sentido, porque los chicos crecen antes de gastar la ropa.",
          "Cada prenda que comprás evita producir una nueva: ahorra en promedio 2.700 litros de agua y 3,6 kg de CO₂.",
        ],
      },
      {
        title: "Comprá o vendé con FENI",
        paragraphs: [
          "Si tenés ropa de tus hijos que ya no usan, podés venderla o consignarla con nosotros: la recibimos, la revisamos, la fotografiamos y la publicamos. Mirá cómo funciona o escribinos para coordinar.",
        ],
      },
    ],
    faqs: [
      {
        q: "¿Dónde queda FENI Circular?",
        a: "Estamos en Villa Domínico, Avellaneda, y atendemos con cita previa. Además enviamos a todo el país con Correo Argentino.",
      },
      {
        q: "¿Puedo vender o consignar ropa de mis hijos en Avellaneda?",
        a: "Sí. Coordinamos por WhatsApp el retiro o el envío de las prendas, las revisamos y las publicamos. Mirá los detalles en la página Vendé con nosotros.",
      },
      SHIPPING_FAQ,
    ],
    related: ["ropa-infantil-avellaneda", "ropa-ninas", "ropa-ninos"],
  },
];

export function getLanding(slug: string): LandingConfig {
  const landing = LANDINGS.find((l) => l.slug === slug);
  if (!landing) throw new Error(`Landing no encontrada: ${slug}`);
  return landing;
}

export const LANDING_LINKS = LANDINGS.map((l) => ({
  slug: l.slug,
  href: `/${l.slug}`,
  label: l.h1,
}));
