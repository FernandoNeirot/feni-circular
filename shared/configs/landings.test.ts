import { LANDINGS, getLanding } from "./landings";
import type { Product } from "@/shared/types/product";

const make = (name: string, gender: Product["gender"]) => ({ name, gender }) as Product;

describe("landings", () => {
  const products = [
    make("a", "unisex"),
    make("b", "niño"),
    make("c", "niña"),
    make("d", "niño"),
  ];

  it("tiene slugs únicos y títulos sin la marca (el template la agrega)", () => {
    const slugs = LANDINGS.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const l of LANDINGS) {
      expect(l.metaTitle).not.toMatch(/FENI/i);
      expect(l.metaDescription.length).toBeLessThanOrEqual(165);
    }
  });

  it("ropa-ninas muestra primero niñas y después unisex, sin niños", () => {
    const names = getLanding("ropa-ninas").select(products).map((p) => p.name);
    expect(names).toEqual(["c", "a"]);
  });

  it("ropa-ninos muestra primero niños y después unisex, sin niñas", () => {
    const names = getLanding("ropa-ninos").select(products).map((p) => p.name);
    expect(names).toEqual(["b", "d", "a"]);
  });

  it("las landings de Avellaneda muestran todo el catálogo", () => {
    expect(getLanding("ropa-infantil-avellaneda").select(products)).toHaveLength(4);
    expect(getLanding("ropa-circular-avellaneda").select(products)).toHaveLength(4);
  });

  it("solo enlaza a landings que existen", () => {
    const slugs = new Set(LANDINGS.map((l) => l.slug));
    for (const l of LANDINGS) for (const r of l.related) expect(slugs.has(r)).toBe(true);
  });
});
