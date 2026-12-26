import { describe, expect, it } from "vitest";

import {
  DEFAULT_VIEW,
  columnsOf,
  parseCatalogQuery,
  parseView,
  perPageOf,
  searchParamsToQuery,
  updateSearchParams,
} from "./catalog-query";

describe("parseCatalogQuery", () => {
  it("подставляет значения по умолчанию для пустого адреса", () => {
    const query = parseCatalogQuery({});

    expect(query).toMatchObject({
      availability: "any",
      offer: "all",
      sort: "popular",
      page: 1,
      perPage: 15,
    });
    expect(query.q).toBeUndefined();
    expect(query.brand).toBeUndefined();
  });

  it("берёт категорию и подкатегорию из пути, а не из query", () => {
    const query = parseCatalogQuery(
      { category: "podmena" },
      { category: "spetsodezhda", subcategory: "zimnyaya" },
    );

    expect(query.category).toBe("spetsodezhda");
    expect(query.subcategory).toBe("zimnyaya");
  });

  it("собирает повторяющийся brand в массив", () => {
    const params = new URLSearchParams("brand=gk-sirius&brand=fakel-spetsodezhda");

    expect(parseCatalogQuery(params).brand).toEqual([
      "gk-sirius",
      "fakel-spetsodezhda",
    ]);
  });

  it("игнорирует мусор в числах и неизвестные значения перечислений", () => {
    const query = parseCatalogQuery(
      new URLSearchParams("priceMin=abc&priceMax=-5&page=0&sort=взлом&offer=нет"),
    );

    expect(query.priceMin).toBeUndefined();
    expect(query.priceMax).toBeUndefined();
    expect(query.page).toBe(1);
    expect(query.sort).toBe("popular");
    expect(query.offer).toBe("all");
  });

  it("разворачивает перевёрнутый диапазон цены", () => {
    const query = parseCatalogQuery(new URLSearchParams("priceMin=9000&priceMax=1000"));

    expect(query.priceMin).toBe(1000);
    expect(query.priceMax).toBe(9000);
  });

  it("не считает `all` выбранным типом", () => {
    expect(parseCatalogQuery(new URLSearchParams("type=all")).type).toBeUndefined();
    expect(parseCatalogQuery(new URLSearchParams("type=bryuki")).type).toBe("bryuki");
  });

  it("выводит размер страницы из вида сетки", () => {
    expect(parseCatalogQuery(new URLSearchParams("view=grid-3")).perPage).toBe(9);
    expect(parseCatalogQuery(new URLSearchParams("view=grid-5")).perPage).toBe(15);
  });
});

describe("parseView", () => {
  it("падает на вид по умолчанию при неизвестном значении", () => {
    expect(parseView(new URLSearchParams("view=grid-7"))).toBe(DEFAULT_VIEW);
    expect(parseView({})).toBe(DEFAULT_VIEW);
  });

  it("считает колонки и размер порции", () => {
    expect(columnsOf("grid-3")).toBe(3);
    expect(perPageOf("grid-3")).toBe(9);
    expect(perPageOf("grid-5")).toBe(15);
  });
});

describe("updateSearchParams", () => {
  it("сбрасывает страницу при смене фильтра", () => {
    const next = updateSearchParams(new URLSearchParams("page=4&brand=gk-sirius"), {
      type: "bryuki",
    });

    expect(next.get("page")).toBeNull();
    expect(next.get("brand")).toBe("gk-sirius");
    expect(next.get("type")).toBe("bryuki");
  });

  it("оставляет страницу, когда её меняют явно", () => {
    const next = updateSearchParams(new URLSearchParams("brand=gk-sirius"), {
      page: "3",
    });

    expect(next.get("page")).toBe("3");
  });

  it("удаляет ключ при null и пустой строке", () => {
    const next = updateSearchParams(new URLSearchParams("q=сапоги&type=bryuki"), {
      q: null,
      type: "",
    });

    expect(next.get("q")).toBeNull();
    expect(next.get("type")).toBeNull();
  });

  it("кладёт массив повторами, заменяя прежние значения", () => {
    const next = updateSearchParams(new URLSearchParams("brand=old"), {
      brand: ["gk-sirius", "fakel-spetsodezhda"],
    });

    expect(next.getAll("brand")).toEqual(["gk-sirius", "fakel-spetsodezhda"]);
  });

  it("не оставляет в адресе значения по умолчанию", () => {
    const next = updateSearchParams(new URLSearchParams("page=2"), {
      sort: "popular",
      offer: "all",
      availability: "any",
      view: "grid-5",
      page: "1",
    });

    expect(searchParamsToQuery(next)).toBe("");
  });

  it("сохраняет неумолчальные значения", () => {
    const next = updateSearchParams(new URLSearchParams(), { sort: "price-asc" });

    expect(searchParamsToQuery(next)).toBe("?sort=price-asc");
  });
});
