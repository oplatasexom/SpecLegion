import { describe, expect, it } from "vitest";

import { catalog, findBySlug } from "./catalog-fixture";
import { buildProductDetail } from "./product-detail";

function detailOf(slug: string) {
  const product = findBySlug(slug);
  expect(product, slug).toBeDefined();
  return buildProductDetail(product!);
}

describe("страница товара", () => {
  it("берёт у витринного товара написанные руками данные", () => {
    const detail = detailOf("sapogi-zashchitnye-uteplennye");

    expect(detail.shortTitle).toBe("Сапоги защитные утеплённые");
    expect(detail.brand.title).toBe("ГК Сириус");
    expect(detail.stockCount).toBe(184);
    expect(detail.certifications.map((item) => item.code)).toEqual([
      "leather",
      "tn",
      "mun200",
    ]);
  });

  it("выводит маркировку сгенерированного товара из его названия", () => {
    const winter = catalog.find(
      (product) =>
        product.detail == null &&
        product.categorySlug === "spetsobuv" &&
        /утеплённые/i.test(product.title) &&
        /подноском/i.test(product.title),
    );

    expect(winter).toBeDefined();
    const codes = buildProductDetail(winter!).certifications.map((item) => item.code);

    expect(codes).toContain("tn");
    expect(codes).toContain("mun200");
  });

  it("не приписывает защитных свойств хозтоварам и запчастям", () => {
    expect(detailOf("nezamerzayka-30").certifications).toEqual([]);
    expect(detailOf("most-zadniy-gazel-3302").certifications).toEqual([]);
  });

  it("даёт обуви размеры, одежде — размер и рост, остальному ничего", () => {
    const shoes = catalog.find(
      (product) => product.detail == null && product.categorySlug === "spetsobuv",
    )!;
    const clothes = catalog.find(
      (product) => product.detail == null && product.categorySlug === "spetsodezhda",
    )!;
    const gear = catalog.find(
      (product) => product.detail == null && product.categorySlug === "instrumenty",
    )!;

    expect(buildProductDetail(shoes).variants.map((group) => group.code)).toEqual([
      "size",
    ]);
    expect(buildProductDetail(clothes).variants.map((group) => group.code)).toEqual([
      "size",
      "height",
    ]);
    expect(buildProductDetail(gear).variants).toEqual([]);
  });

  it("показывает недоступный размер, а не прячет его", () => {
    const shoes = catalog.find(
      (product) => product.detail == null && product.categorySlug === "spetsobuv",
    )!;
    const sizes = buildProductDetail(shoes).variants[0]!.options;

    expect(sizes.some((option) => !option.available)).toBe(true);
    expect(sizes).toHaveLength(7);
  });

  it("сливает группы характеристик по заголовку", () => {
    const detail = detailOf("sapogi-zashchitnye-uteplennye");
    const titles = detail.specs.map((group) => group.title);

    expect(titles).toEqual([...new Set(titles)]);

    const protection = detail.specs.find((group) => group.title === "Защитные свойства");
    expect(protection!.items.map((item) => item.label)).toEqual([
      "Температурный режим",
      "Класс защиты",
    ]);
    expect(protection!.items.at(-1)!.value).toBe("Кожа, Тн, Мун 200");
  });

  it("не выдумывает остаток у товара под заказ", () => {
    const expected = catalog.find((product) => !product.inStock)!;
    expect(buildProductDetail(expected).stockCount).toBeNull();
  });
});
