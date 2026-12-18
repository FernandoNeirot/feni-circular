import { ArrowRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function HeroCarousel() {
  return (
    <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <div className="relative isolate h-full">
        <Image
          src="/images/hero-1.jpg"
          alt="Ropa infantil circular de FENI Circular, Avellaneda"
          fill
          className="object-cover"
          sizes="100vw"
          priority
          fetchPriority="high"
          quality={75}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent pointer-events-none" />
      </div>

      <div className="absolute inset-0 z-10 flex items-end justify-center pb-10 pointer-events-none">
        <div className="pointer-events-auto max-w-3xl px-6 text-center space-y-5 md:space-y-6">
          <div className="space-y-2 text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Ropa circular infantil en Avellaneda
            </h1>
            <p className="text-base md:text-xl font-medium">
              Prendas usadas en excelente estado, con medidas reales. Retiro en Villa Domínico o
              envío a todo el país.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              size="lg"
              variant="default"
              className="h-12 md:h-14 w-full sm:w-auto px-9 md:px-11 rounded-full text-base md:text-lg font-semibold tracking-wide shadow-[0_10px_36px_rgba(88,28,135,0.55)] hover:shadow-[0_14px_44px_rgba(88,28,135,0.65)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 ring-2 ring-white/25"
              asChild
            >
              <Link href="/productos">
                Ver productos
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 md:h-14 w-full sm:w-auto px-8 rounded-full text-base md:text-lg font-semibold border-2 border-white/80 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-foreground"
              asChild
            >
              <Link href="/vende-con-nosotros">Vendé tu ropa</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
