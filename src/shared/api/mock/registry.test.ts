import { describe, expect, it } from "vitest";

import { isLimitedStock } from "@/shared/lib/stock";

import { queryCatalog } from "./catalog-engine";
import { catalog, findBySlug } from "./catalog-fixture";
import { curatedProducts } from "./curated-products";
import { buildProductDetail } from "./product-detail";
import { catalogBanners, bestOffers, featuredProducts, seasonalOffers } from "./showcase";

describe("реестр товаров", () => {
  it("не повторяет слаги и артикулы", () => {
    const slugs = new Set(catalog.map((product) => product.slug));
    const articles = new Set(catalog.map((product) => product.article));

    expect(slugs.size).toBe(catalog.length);
    expect(articles.size).toBe(catalog.length);
  });

  it("держит слаги латиницей: адрес уходит в ссылки и рекламу", () => {
    const bad = catalog.filter((product) => !/^[a-z0-9-]+$/.test(product.slug));
    expect(bad.map((product) => product.slug)).toEqual([]);
  });

  it("отдаёт в hero ту же цену и артикул, что в каталоге", () => {
    for (const slide of featuredProducts()) {
      const inCatalog = findBySlug(slide.slug);

      expect(inCatalog).toBeDefined();
      expect(slide.price).toEqual(inCatalog!.price);
      expect(slide.rating).toEqual(inCatalog!.rating);
    }
  });

  it("ведёт баннеры каталога на существующие карточки", () => {
    for (const banner of catalogBanners()) {
      const slug = banner.href.replace("/product/", "");
      expect(findBySlug(slug), banner.href).toBeDefined();
    }
  });

  it("подбирает баннеры под категорию, а в пустой показывает общий набор", () => {
    const shoes = catalogBanners("spetsobuv");
    expect(shoes.length).toBeGreaterThan(0);
    for (const banner of shoes) {
      expect(findBySlug(banner.href.replace("/product/", ""))!.categorySlug).toBe(
        "spetsobuv",
      );
    }

    expect(catalogBanners("ohrana-truda").length).toBeGreaterThan(0);
  });

  it("собирает витрины из товаров каталога, а не из отдельных данных", () => {
    for (const item of [...bestOffers().items, ...seasonalOffers().items]) {
      const inCatalog = findBySlug(item.slug);

      expect(inCatalog).toBeDefined();
      expect(item.article).toBe(inCatalog!.article);
      expect(item.price.amount).toBe(inCatalog!.price.amount);
    }
  });

  it("отдаёт выборку по id для «недавно смотрели» в порядке запроса", () => {
    const ids = [curatedProducts[2]!.id, curatedProducts[0]!.id];
    const page = queryCatalog({ ids });

    expect(page.items.map((item) => item.id)).toEqual(ids);
  });

  it("знает массу и остаток у каждой позиции", () => {
    const noWeight = catalog.filter((product) => product.weight == null);
    expect(noWeight.map((product) => product.slug)).toEqual([]);

    const badStock = catalog.filter((product) =>
      product.inStock ? product.stockCount == null : product.stockCount != null,
    );
    expect(badStock.map((product) => product.slug)).toEqual([]);
  });

  it("не обещает постоплату там, где её быть не может", () => {
    for (const product of catalog) {
      if (!product.postpaid) continue;

      expect(product.inStock, product.slug).toBe(true);
      expect(product.price.amount, product.slug).toBeLessThanOrEqual(20_000);
      expect(product.weight!, product.slug).toBeLessThanOrEqual(15);
    }

    expect(catalog.some((product) => product.postpaid)).toBe(true);
    expect(catalog.some((product) => !product.postpaid)).toBe(true);
  });

  it("молчит о наличии, когда товара хватает", () => {
    for (const product of catalog) {
      if (product.availability === "expected") {
        expect(product.stockLabel, product.slug).toBe("Ожидается");
      } else if (isLimitedStock(product.stockCount)) {
        expect(product.stockLabel, product.slug).toBe(`Осталось ${product.stockCount}`);
      } else {
        expect(product.stockLabel, product.slug).toBeNull();
      }
    }
  });

  it("предупреждает о малом остатке и у витринного товара", () => {
    const mostGazel = findBySlug("most-zadniy-gazel-3302")!;

    expect(mostGazel.stockCount).toBe(6);
    expect(mostGazel.stockLabel).toBe("Осталось 6");
  });

  it("показывает в характеристиках ту же массу, что уходит в корзину", () => {
    const mostGazel = findBySlug("most-zadniy-gazel-3302")!;
    const specs = buildProductDetail(mostGazel).specs.flatMap((group) => group.items);
    const mass = specs.find((item) => item.label === "Масса");

    expect(mostGazel.weight).toBe(118);
    expect(mass?.value).toBe("118 кг");
  });

  it("открывает страницу товара для любой позиции каталога", () => {
    const sample = [
      catalog[0]!,
      catalog[Math.floor(catalog.length / 2)]!,
      catalog.at(-1)!,
    ];

    for (const product of sample) {
      const detail = buildProductDetail(product);

      expect(detail.slug).toBe(product.slug);
      expect(detail.article).toBe(product.article);
      expect(detail.price).toEqual(product.price);
      expect(detail.description.length).toBeGreaterThan(0);
      expect(detail.specs[0]!.title).toBe("Основные");
      expect(detail.delivery.length).toBeGreaterThan(0);
    }
  });
});
