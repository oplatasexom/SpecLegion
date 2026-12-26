import { describe, expect, it } from "vitest";

import { absoluteUrl, breadcrumbList, catalogRobots, isFilteredCatalog } from "./seo";

describe("absoluteUrl", () => {
  it("достраивает путь до полного адреса", () => {
    expect(absoluteUrl("/catalog")).toBe("http://localhost:3000/catalog");
  });

  it("не сдваивает слэш", () => {
    expect(absoluteUrl("/")).toBe("http://localhost:3000/");
  });
});

describe("isFilteredCatalog", () => {
  it("чистый раздел считает самостоятельной страницей", () => {
    expect(isFilteredCatalog({})).toBe(false);
    expect(isFilteredCatalog({ view: "grid-3" })).toBe(false);
  });

  it("узнаёт фильтры, сортировку и пагинацию", () => {
    expect(isFilteredCatalog({ offer: "hit" })).toBe(true);
    expect(isFilteredCatalog({ sort: "price-asc" })).toBe(true);
    expect(isFilteredCatalog({ page: "2" })).toBe(true);
    expect(isFilteredCatalog({ q: "сапоги" })).toBe(true);
    expect(isFilteredCatalog({ priceMin: "1000" })).toBe(true);
  });

  it("считает фильтром и повторяющийся параметр", () => {
    expect(isFilteredCatalog({ brand: ["gk-sirius", "fakel"] })).toBe(true);
    expect(isFilteredCatalog({ brand: [] })).toBe(false);
  });

  it("пустое значение фильтром не считает", () => {
    expect(isFilteredCatalog({ q: "" })).toBe(false);
  });
});

describe("catalogRobots", () => {
  it("оставляет follow даже там, где закрыл индексацию", () => {
    expect(catalogRobots(true)).toEqual({ index: false, follow: true });
    expect(catalogRobots(false)).toEqual({ index: true, follow: true });
  });
});

describe("breadcrumbList", () => {
  it("нумерует крошки и оставляет последнюю без ссылки", () => {
    const list = breadcrumbList([
      { label: "Главная", href: "/" },
      { label: "Каталог", href: "/catalog" },
      { label: "Сапоги" },
    ]);

    expect(list.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: "Главная",
        item: "http://localhost:3000/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Каталог",
        item: "http://localhost:3000/catalog",
      },
      { "@type": "ListItem", position: 3, name: "Сапоги" },
    ]);
  });
});
