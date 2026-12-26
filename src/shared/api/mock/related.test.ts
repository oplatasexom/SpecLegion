import { describe, expect, it } from "vitest";

import { catalog, findBySlug } from "./catalog-fixture";
import { relatedProducts } from "./related";

describe("похожие и сопутствующие", () => {
  const boots = findBySlug("sapogi-zashchitnye-uteplennye")!;

  it("не предлагает в замену то, чего нет в наличии", () => {
    for (const kind of ["similar", "bought-together"] as const) {
      const items = relatedProducts(boots, kind, 20);

      expect(items.length, kind).toBeGreaterThan(0);
      expect(
        items.filter((item) => !item.inStock).map((item) => item.slug),
        kind,
      ).toEqual([]);
    }
  });

  it("не предлагает замену товару, которого нет, из числа таких же отсутствующих", () => {
    const gone = catalog.find((item) => !item.inStock)!;
    const items = relatedProducts(gone, "similar", 20);

    expect(items.length).toBeGreaterThan(0);
    expect(items.every((item) => item.inStock)).toBe(true);
  });

  it("держит «похожие» в том же типе товара", () => {
    for (const item of relatedProducts(boots, "similar", 10)) {
      expect(findBySlug(item.slug)!.type).toBe(boots.type);
    }
  });

  it("не кладёт сам товар в его же ленту", () => {
    const items = relatedProducts(boots, "similar", 20);
    expect(items.map((item) => item.id)).not.toContain(boots.id);
  });

  it("предлагает в сопутствующих другой тип, а не вторые такие же", () => {
    const items = relatedProducts(boots, "bought-together", 10);

    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(findBySlug(item.slug)!.type).not.toBe(boots.type);
    }
  });
});
