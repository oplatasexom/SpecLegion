import { describe, expect, it } from "vitest";

import { buildFilters, queryCatalog } from "./catalog-engine";
import { catalog } from "./catalog-fixture";

const CATEGORY = "spetsodezhda";

describe("queryCatalog", () => {
  it("режет выдачу на страницы и считает их количество", () => {
    const first = queryCatalog({ category: CATEGORY, perPage: 15, page: 1 });
    const second = queryCatalog({ category: CATEGORY, perPage: 15, page: 2 });

    expect(first.items).toHaveLength(15);
    expect(first.totalPages).toBe(Math.ceil(first.total / 15));
    expect(second.page).toBe(2);
    const ids = new Set(first.items.map((item) => item.id));
    expect(second.items.some((item) => ids.has(item.id))).toBe(false);
  });

  it("прижимает страницу за пределами выдачи к последней", () => {
    const result = queryCatalog({ category: CATEGORY, perPage: 15, page: 9999 });

    expect(result.page).toBe(result.totalPages);
    expect(result.items.length).toBeGreaterThan(0);
  });

  it("не отдаёт наружу поля, которых нет в контракте", () => {
    const [item] = queryCatalog({ category: CATEGORY }).items;

    expect(item).toBeDefined();
    expect(item).not.toHaveProperty("brand");
    expect(item).not.toHaveProperty("type");
    expect(item).not.toHaveProperty("popularity");
  });

  it("фильтрует по цене включительно", () => {
    const result = queryCatalog({
      category: CATEGORY,
      priceMin: 3000,
      priceMax: 5000,
      perPage: 60,
    });

    expect(result.items.length).toBeGreaterThan(0);
    for (const item of result.items) {
      expect(item.price.amount).toBeGreaterThanOrEqual(3000);
      expect(item.price.amount).toBeLessThanOrEqual(5000);
    }
  });

  it("объединяет несколько производителей по ИЛИ", () => {
    const one = queryCatalog({ category: CATEGORY, brand: ["gk-sirius"] }).total;
    const other = queryCatalog({
      category: CATEGORY,
      brand: ["fakel-spetsodezhda"],
    }).total;
    const both = queryCatalog({
      category: CATEGORY,
      brand: ["gk-sirius", "fakel-spetsodezhda"],
    }).total;

    expect(both).toBe(one + other);
  });

  it("ищет по названию и по артикулу", () => {
    const sample = catalog.find((product) => product.categorySlug === CATEGORY)!;

    const byArticle = queryCatalog({ q: sample.article });
    expect(byArticle.items.map((item) => item.id)).toContain(sample.id);

    const byTitle = queryCatalog({ category: CATEGORY, q: "костюм", perPage: 60 });
    expect(byTitle.total).toBeGreaterThan(0);
    for (const item of byTitle.items) {
      expect(item.title.toLowerCase()).toContain("костюм");
    }
  });

  it("сортирует по возрастанию и убыванию стоимости", () => {
    const asc = queryCatalog({ category: CATEGORY, sort: "price-asc", perPage: 60 });
    const desc = queryCatalog({ category: CATEGORY, sort: "price-desc", perPage: 60 });

    const amounts = asc.items.map((item) => item.price.amount);
    expect([...amounts].sort((a, b) => a - b)).toEqual(amounts);
    expect(desc.items[0]!.price.amount).toBeGreaterThanOrEqual(
      asc.items[0]!.price.amount,
    );
  });

  it("оставляет только товары с нужным бейджем", () => {
    const result = queryCatalog({ category: CATEGORY, offer: "sale", perPage: 60 });

    expect(result.total).toBeGreaterThan(0);
    for (const item of result.items) {
      expect(item.badges.some((badge) => badge.kind === "sale")).toBe(true);
    }
  });

  it("возвращает товары по id в порядке запроса и игнорирует прочие фильтры", () => {
    const ids = [catalog[40]!.id, catalog[2]!.id, catalog[17]!.id];

    const result = queryCatalog({ ids, category: "spetsobuv", priceMax: 1 });

    expect(result.items.map((item) => item.id)).toEqual(ids);
  });

  it("пропускает несуществующие id, а не падает", () => {
    const result = queryCatalog({ ids: [catalog[0]!.id, -1] });

    expect(result.items).toHaveLength(1);
  });
});

describe("buildFilters — разделы категории", () => {
  const SECTIONS = [
    { slug: "zimnyaya", title: "зимняя" },
    { slug: "letnyaya", title: "летняя" },
    { slug: "zashchitnaya", title: "защитная" },
  ];

  it("считает товары в каждом разделе и подписывает их из /categories", () => {
    const filters = buildFilters({ category: CATEGORY }, SECTIONS);

    expect(filters.subcategories.map((option) => option.label)).toEqual([
      "зимняя",
      "летняя",
      "защитная",
    ]);

    const winter = filters.subcategories.find((option) => option.value === "zimnyaya")!;
    expect(winter.count).toBe(
      queryCatalog({ category: CATEGORY, subcategory: "zimnyaya" }).total,
    );
  });

  it("не обнуляет соседние разделы, когда один уже выбран", () => {
    const filters = buildFilters(
      { category: CATEGORY, subcategory: "zimnyaya" },
      SECTIONS,
    );

    expect(filters.subcategories.every((option) => option.count > 0)).toBe(true);
  });

  it("сужает счётчики разделов остальными фильтрами", () => {
    const all = buildFilters({ category: CATEGORY }, SECTIONS);
    const narrowed = buildFilters(
      { category: CATEGORY, availability: "low" },
      SECTIONS,
    );

    expect(narrowed.subcategories[0]!.count).toBeLessThan(all.subcategories[0]!.count);
  });

  it("отдаёт пустой список там, где разделов нет", () => {
    expect(buildFilters({ category: "zapchasti" }).subcategories).toEqual([]);
    expect(buildFilters({}).subcategories).toEqual([]);
  });
});

describe("buildFilters", () => {
  it("считает варианты своей группы без учёта её же выбора", () => {
    const query = { category: CATEGORY, brand: ["gk-sirius"] };
    const filters = buildFilters(query);

    const others = filters.brands.filter((option) => option.value !== "gk-sirius");
    expect(others.every((option) => option.count > 0)).toBe(true);

    const selected = filters.brands.find((option) => option.value === "gk-sirius")!;
    expect(selected.count).toBe(queryCatalog(query).total);
  });

  it("сужает счётчики соседних групп выбранным фильтром", () => {
    const all = buildFilters({ category: CATEGORY });
    const narrowed = buildFilters({ category: CATEGORY, brand: ["gk-sirius"] });

    const allTypes = all.types.find((option) => option.value === "all")!;
    const narrowedTypes = narrowed.types.find((option) => option.value === "all")!;

    expect(narrowedTypes.count).toBeLessThan(allTypes.count);
  });

  it("показывает только типы своей категории, отсортированные по алфавиту", () => {
    const filters = buildFilters({ category: "spetsobuv" });
    const labels = filters.types
      .filter((option) => option.value !== "all")
      .map((option) => option.label);

    expect(labels).toContain("Сапоги");
    expect(labels).not.toContain("Костюм");
    expect(labels).toEqual([...labels].sort((a, b) => a.localeCompare(b, "ru")));
  });

  it("не учитывает выбранную цену в границах ползунка", () => {
    const wide = buildFilters({ category: CATEGORY });
    const narrow = buildFilters({ category: CATEGORY, priceMin: 3000, priceMax: 4000 });

    expect(narrow.price).toEqual(wide.price);
  });

  it("вместо схлопнутой шкалы отдаёт диапазон категории, когда ничего не нашлось", () => {
    const filters = buildFilters({ category: CATEGORY, q: "такого-товара-нет" });

    expect(filters.price.max).toBeGreaterThan(filters.price.min);
  });
});

it("ищет по названиям категорий и разделов из справочника и согласует счётчики", () => {
  const categories = [
    {
      slug: "sredstva-zashchity",
      title: "Средства защиты",
      subcategories: [{ slug: "zashchita-golovy", title: "Защита головы" }],
    },
  ];
  const query = { q: "Средства защиты" };
  const expected = queryCatalog({ category: "sredstva-zashchity" }).total;
  expect(expected).toBeGreaterThan(0);
  expect(queryCatalog(query, categories).total).toBe(expected);
  expect(buildFilters(query, [], categories).types[0]?.count).toBe(expected);
  expect(
    queryCatalog({ q: "Защита головы", category: "sredstva-zashchity" }, categories)
      .total,
  ).toBe(
    queryCatalog({ category: "sredstva-zashchity", subcategory: "zashchita-golovy" })
      .total,
  );
});
