"use client";

import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  Handshake,
  RefreshCw,
  Search,
  Shirt,
  ShoppingBag,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/shared/components/WhatsAppIcon";
import { SiteFooter } from "@/shared/components/SiteFooter";
import { whatsappNumber } from "@/shared/configs/whatsapp";
import { faqSections } from "./faq-data";

const sectionIcons: Record<string, LucideIcon> = {
  compras: ShoppingBag,
  envios: Truck,
  prendas: Shirt,
  cambios: RefreshCw,
  vender: Handshake,
};

/** Minúsculas y sin tildes, para que "envio" encuentre "envíos". */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function FAQPageClient() {
  const [query, setQuery] = useState("");

  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hola! Tengo una consulta sobre FENI"
  )}`;

  const trimmed = query.trim();
  const isSearching = trimmed.length > 0;

  const visibleSections = useMemo(() => {
    if (!isSearching) return faqSections;
    const terms = normalize(trimmed).split(/\s+/);
    return faqSections
      .map((section) => ({
        ...section,
        questions: section.questions.filter((faq) => {
          const haystack = normalize(`${faq.q} ${faq.a}`);
          return terms.every((term) => haystack.includes(term));
        }),
      }))
      .filter((section) => section.questions.length > 0);
  }, [isSearching, trimmed]);

  const totalResults = visibleSections.reduce((sum, s) => sum + s.questions.length, 0);

  return (
    <div className="min-h-screen bg-background">
      <section className="px-4 pt-10 pb-6 md:pt-14 text-center bg-linear-to-b from-info/5 via-background to-background">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground">Preguntas Frecuentes</h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Todo lo que necesitás saber antes de comprar o vender en FENI.
          </p>

          <div className="relative max-w-xl mx-auto pt-2">
            <label htmlFor="faq-search" className="sr-only">
              Buscar en las preguntas frecuentes
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscá tu duda: envío, talles, pago…"
              autoComplete="off"
              className="h-12 rounded-full border-2 border-primary/20 bg-card pl-11 pr-11 shadow-sm focus-visible:ring-primary/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {isSearching && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Borrar búsqueda"
                className="absolute right-3 top-1/2 mt-1 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {!isSearching && (
        <nav
          aria-label="Categorías de preguntas"
          className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80"
        >
          <ul className="mx-auto flex max-w-3xl gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center">
            {faqSections.map((section) => {
              const Icon = sectionIcons[section.id];
              return (
                <li key={section.id} className="shrink-0">
                  <a
                    href={`#${section.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {Icon && <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />}
                    {section.short}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <section className="py-8 px-4 md:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          {isSearching && (
            <p className="text-sm text-muted-foreground" role="status" aria-live="polite">
              {totalResults === 0
                ? "No encontramos resultados."
                : `${totalResults} ${totalResults === 1 ? "resultado" : "resultados"} para “${trimmed}”`}
            </p>
          )}

          {isSearching && totalResults === 0 && (
            <div className="rounded-2xl border bg-card p-8 text-center space-y-3">
              <p className="text-foreground font-medium">
                Probá con otra palabra o consultanos directamente.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <Button variant="outline" className="rounded-full" onClick={() => setQuery("")}>
                  Ver todas las preguntas
                </Button>
                <Button asChild className="rounded-full gap-2">
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="h-4 w-4" />
                    Preguntar por WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          )}

          {visibleSections.map((section) => {
            const Icon = sectionIcons[section.id];
            const globalIndex = faqSections.findIndex((s) => s.id === section.id);
            const allIds = section.questions.map((_, j) => `${section.id}-${j}`);
            return (
              <div key={section.id} id={section.id} className="scroll-mt-36">
                <h2 className="mb-4 flex items-center gap-3 text-xl font-bold text-foreground">
                  {Icon && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                  {section.title}
                </h2>

                {section.id === "cambios" && !isSearching && (
                  <div className="mb-3 rounded-xl border border-secondary/60 bg-secondary/20 p-4 text-sm text-foreground">
                    <p className="font-semibold">Regla clave</p>
                    <p className="mt-1">
                      Tenés <strong>5 días</strong> desde la compra para pedir un cambio. Las
                      prendas en <strong>Promoción</strong> no tienen cambio ni devolución.
                    </p>
                  </div>
                )}

                {/* key: al cambiar la búsqueda se vuelve a montar con los resultados abiertos. */}
                <Accordion
                  key={`${section.id}-${trimmed}`}
                  type="multiple"
                  defaultValue={
                    isSearching ? allIds : globalIndex === 0 ? [`${section.id}-0`] : []
                  }
                  className="space-y-3"
                >
                  {section.questions.map((faq, j) => (
                    <AccordionItem
                      key={j}
                      value={`${section.id}-${j}`}
                      className="rounded-xl border bg-card shadow-sm transition-colors data-[state=open]:border-primary/40 data-[state=open]:bg-primary/5"
                    >
                      <AccordionTrigger className="px-5 py-4 text-left text-foreground hover:no-underline hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl [&>svg]:text-primary">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="px-5 text-muted-foreground leading-relaxed">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-12 px-4 text-center">
        <div className="max-w-md mx-auto space-y-4 p-8 rounded-2xl bg-card border shadow-sm">
          <WhatsAppIcon className="h-10 w-10 text-[#25D366] mx-auto" />
          <h2 className="text-xl font-bold text-foreground">¿No encontraste tu respuesta?</h2>
          <p className="text-sm text-muted-foreground">
            Escribinos por WhatsApp y te respondemos en minutos.
          </p>
          <Button asChild className="rounded-full gap-2">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="h-4 w-4" />
              Chateá con nosotros
            </a>
          </Button>
        </div>
      </section>

      <SiteFooter whatsappHref={whatsappHref} />
    </div>
  );
}
