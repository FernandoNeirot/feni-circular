"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@/shared/types/product";
import { useQuery } from "@tanstack/react-query";
import { HeroCarousel } from "@/shared/components/HeroCarousel";
import { ProductGrid } from "@/shared/components/ProductGrid";
import { Button } from "@/shared/components/ui/button";
import { useFavorites } from "@/shared/components/favorites-provider";
import { productsQueryOptions } from "@/shared/queries/productos";
import Link from "next/link";
import {
  Camera,
  Droplets,
  Flower2,
  Instagram,
  LayoutGrid,
  MapPin,
  Rocket,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  RefreshCw,
  Recycle,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/shared/components/WhatsAppIcon";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { whatsappNumber } from "@/shared/configs/whatsapp";

interface PageclientProps {
  /** Catálogo leído en el servidor: así el HTML inicial ya trae los productos. */
  initialProducts?: Product[];
  testimonials: {
    name: string;
    text: string;
    rating: number;
  }[];
}

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  as?: React.ElementType;
  revealOnMount?: boolean;
}

/**
 * Los bloques bajo el pliegue se ocultan recién cuando el JS ya montó y comprobó que
 * están fuera de pantalla; sin JS (o con JS lento) el contenido siempre es visible.
 * prefers-reduced-motion se resuelve por CSS (globals.css).
 */
function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
  as: Component = "div",
  revealOnMount = false,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (revealOnMount) return;
    const element = ref.current;
    if (!element) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.9) return;

    element.classList.add("reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        element.classList.add("is-visible");
        observer.disconnect();
      },
      { threshold: 0.18, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [revealOnMount]);

  return (
    <Component
      ref={ref}
      className={`${className}${revealOnMount ? " reveal-on-scroll is-visible" : ""}`.trim()}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </Component>
  );
}

function seededShuffle<T>(items: T[], seedKey: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    h ^= seedKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let seed = h >>> 0;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function poolIdentity(products: Product[]): string {
  return products
    .map((p) => String(p.id ?? p.slug ?? p.name))
    .sort()
    .join("\0");
}

function buscarAgeRange(ageRange: string): string {
  return `/productos?ageRange=${encodeURIComponent(ageRange)}`;
}

function createdAtMs(p: Product): number {
  if (!p.createdAt) return 0;
  const t = new Date(p.createdAt).getTime();
  return Number.isFinite(t) ? t : 0;
}

const AGE_RANGES = ["2-6 años", "7-12 años", "13-16 años"] as const;

const TRUST_ITEMS: { icon: LucideIcon; label: string; href: string }[] = [
  { icon: Truck, label: "Envíos a todo el país", href: "/preguntas-frecuentes#envios" },
  { icon: RefreshCw, label: "Cambios dentro de 5 días", href: "/preguntas-frecuentes#cambios" },
  { icon: Ruler, label: "Medidas reales en cm", href: "/preguntas-frecuentes#prendas" },
  { icon: ShieldCheck, label: "Inspección de 6 pasos", href: "/como-funciona-feni" },
];

const SHOP_CATEGORIES: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/ropa-ninas", label: "Ropa de niñas", icon: Flower2 },
  { href: "/ropa-ninos", label: "Ropa de niños", icon: Rocket },
  { href: "/productos", label: "Todo el catálogo", icon: LayoutGrid },
];

const Pageclient = ({ testimonials, initialProducts }: PageclientProps) => {
  const { favoriteIds } = useFavorites();
  const { data: products = [] } = useQuery({
    ...productsQueryOptions,
    initialData: initialProducts?.length ? initialProducts : undefined,
  });

  const featuredProducts = useMemo(() => {
    const pool = products.filter((p) => p.featured);
    return seededShuffle(pool, `featured:${poolIdentity(pool)}`).slice(0, 4);
  }, [products]);

  const trendingProducts = useMemo(() => {
    const pool = products.filter((p) => p.trending);
    return seededShuffle(pool, `trending:${poolIdentity(pool)}`).slice(0, 4);
  }, [products]);

  /** Último ingreso: más reciente por `createdAt` (sin fecha al final). */
  const recentlyArrivedProducts = useMemo(() => {
    return [...products].sort((a, b) => createdAtMs(b) - createdAtMs(a)).slice(0, 4);
  }, [products]);

  const [activeAge, setActiveAge] = useState<string>(AGE_RANGES[0]);
  const productsByAgeRange = useMemo(() => {
    const map: Record<string, Product[]> = {};
    for (const range of AGE_RANGES) {
      map[range] = products.filter((p) => p.ageRange === range).slice(0, 4);
    }
    return map;
  }, [products]);
  const availableAges = AGE_RANGES.filter((r) => productsByAgeRange[r].length > 0);
  const currentAge = availableAges.includes(activeAge as (typeof AGE_RANGES)[number])
    ? activeAge
    : availableAges[0];

  const favoriteProducts = products.filter((p) => favoriteIds.includes(String(p.id)) && !p.soldOut);
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `hola, te queria consultar por la ropa de FENI\n${process.env.NEXT_PUBLIC_BASE_URL ?? ""}`
  )}`;
  return (
    <>
      <HeroCarousel />

      <section aria-label="Por qué comprar en FENI" className="border-b bg-card">
        <ul className="mx-auto grid max-w-5xl grid-cols-2 md:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <Link
                href={href}
                className="flex h-full items-center justify-center gap-2 px-3 py-4 text-center text-sm font-medium text-foreground transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="home-categories" className="px-4 md:px-8 pt-10 pb-2">
        <div className="max-w-5xl mx-auto space-y-5">
          <h2 id="home-categories" className="text-2xl md:text-3xl font-bold text-center">
            Comprá por categoría
          </h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {SHOP_CATEGORIES.map(({ href, label, icon: Icon }, i) => (
              <li key={href} className={i === 2 ? "col-span-2 md:col-span-1" : ""}>
                <Link
                  href={href}
                  className="flex h-full min-h-24 flex-col items-center justify-center gap-2 rounded-2xl border-2 bg-card p-4 text-center font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {favoriteProducts.length >= 1 && (
        <ProductGrid title="Mis favoritos" products={favoriteProducts} />
      )}

      <ProductGrid title="Recién llegados" products={recentlyArrivedProducts} priorityImageCount={2} />
      <ProductGrid title="Destacados" products={featuredProducts} />

      {availableAges.length > 0 && currentAge && (
        <ProductGrid
          title="Comprá por edad"
          products={productsByAgeRange[currentAge]}
          seeAllHref={buscarAgeRange(currentAge)}
          controls={
            <div role="group" aria-label="Rango de edad" className="flex flex-wrap gap-2">
              {availableAges.map((range) => {
                const selected = range === currentAge;
                return (
                  <button
                    key={range}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveAge(range)}
                    className={`rounded-full border-2 px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      selected
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {range}
                  </button>
                );
              })}
            </div>
          }
        />
      )}

      <RevealOnScroll as="section" className="py-14 px-4 md:px-8" delayMs={0}>
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center">Por qué FENI es distinto</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                color: "bg-primary/10 text-primary",
                title: "Revisamos cada prenda",
                text: "Inspección de 6 pasos y higiene profesional. Rechazamos más del 40% de lo que recibimos.",
              },
              {
                icon: Ruler,
                color: "bg-info/10 text-info",
                title: "Medidas reales",
                text: "Medimos con cinta métrica y publicamos centímetros, no solo el talle de la etiqueta.",
              },
              {
                icon: Camera,
                color: "bg-accent/10 text-accent",
                title: "Fotos sin filtros",
                text: "Fotografiamos cada prenda y mostramos los detalles menores. Lo que ves es lo que llega.",
              },
            ].map(({ icon: Icon, color, title, text }) => (
              <div key={title} className="rounded-2xl border bg-card p-6 text-center space-y-3">
                <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${color}`}>
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm">
            <Link href="/como-funciona-feni" className="font-medium text-primary hover:underline">
              Conocé cómo funciona FENI
            </Link>
            {" · "}
            <Link href="/preguntas-frecuentes" className="font-medium text-primary hover:underline">
              Preguntas frecuentes
            </Link>
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll as="section" className="py-12 px-4 md:px-8" delayMs={0}>
        <div className="max-w-4xl mx-auto bg-linear-to-r from-primary/10 via-info/10 to-secondary/10 rounded-3xl p-8 md:p-12 text-center space-y-6">
          <Droplets className="h-10 w-10 text-primary mx-auto" aria-hidden />
          <h2 className="text-2xl font-bold text-foreground">Tu compra tiene impacto</h2>
          <p className="text-foreground max-w-xl mx-auto">
            La industria textil es una de las más contaminantes del mundo. Elegir ropa circular
            alarga la vida de cada prenda.
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Droplets, value: "2.700 L", label: "de agua ahorrados por prenda" },
              { icon: Leaf, value: "3,6 kg", label: "de CO₂ evitados por prenda" },
              { icon: Recycle, value: "Menos", label: "residuos textiles" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="rounded-2xl bg-card p-4 border">
                <Icon className="h-5 w-5 text-primary mx-auto mb-1" aria-hidden />
                <dd className="text-2xl font-bold text-foreground">{value}</dd>
                <dt className="text-xs text-muted-foreground">{label}</dt>
              </div>
            ))}
          </dl>
          <p className="text-xs text-muted-foreground">Valores promedio estimados.</p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll as="section" className="py-14 px-4 md:px-8 bg-muted/30" delayMs={0}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
            Lo que dicen quienes ya compraron
          </h2>
          <ul className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <li key={i} className="bg-card border rounded-2xl p-6 space-y-3">
                <div
                  className="flex gap-0.5"
                  role="img"
                  aria-label={`${t.rating} de 5 estrellas`}
                >
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-secondary text-secondary" aria-hidden />
                  ))}
                </div>
                <blockquote className="text-foreground italic">&quot;{t.text}&quot;</blockquote>
                <p className="text-sm font-semibold text-foreground">— {t.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </RevealOnScroll>

      <ProductGrid title="Favoritos de mamá y papá" products={trendingProducts} />

      <section aria-labelledby="home-local" className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl border bg-card p-8 md:p-10 space-y-4">
          <div className="flex items-center gap-3">
            <MapPin className="h-6 w-6 text-primary" aria-hidden />
            <h2 id="home-local" className="text-2xl font-bold text-foreground">
              Ropa circular en Avellaneda
            </h2>
          </div>
          <p className="text-foreground/80">
            FENI Circular es una tienda de ropa infantil usada con base en Villa Domínico,
            Avellaneda. Si vivís cerca, podés retirar tu compra con cita previa y pagar en efectivo;
            si no, enviamos a todo el país con Correo Argentino.
          </p>
          <p className="text-foreground/80">
            ¿Tenés ropa de tus hijos que ya no usan? También la recibimos para venderla o
            consignarla.{" "}
            <Link href="/vende-con-nosotros" className="text-primary font-medium hover:underline">
              Mirá cómo vender con nosotros
            </Link>
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button asChild className="rounded-full gap-2">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-4 w-4" />
                Coordinar retiro por WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/preguntas-frecuentes#envios">Ver envíos y entregas</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            También podés mirar:{" "}
            <Link href="/ropa-infantil-avellaneda" className="text-primary hover:underline">
              ropa infantil en Avellaneda
            </Link>
            {" · "}
            <Link href="/ropa-circular-avellaneda" className="text-primary hover:underline">
              ropa circular en Avellaneda
            </Link>
          </p>
        </div>
      </section>

      <RevealOnScroll as="section" className="py-14 px-4 md:px-8 text-center" delayMs={0}>
        <div className="max-w-md mx-auto space-y-4">
          <Instagram className="h-10 w-10 text-foreground mx-auto" aria-hidden />
          <h2 className="text-2xl font-bold text-foreground">Seguinos en Instagram</h2>
          <p className="text-foreground text-sm">
            Mirá las últimas prendas, tips de moda circular y más.
          </p>
          <Button
            asChild
            variant="outline"
            className="rounded-full gap-2 border-border text-foreground hover:bg-accent/10"
          >
            <a
              href="https://www.instagram.com/fenicircular/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="h-4 w-4" aria-hidden />
              @fenicircular
            </a>
          </Button>
        </div>
      </RevealOnScroll>
      <SiteFooter whatsappHref={whatsappHref} />
    </>
  );
};

export default Pageclient;
