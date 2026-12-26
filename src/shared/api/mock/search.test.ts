import { describe, expect, it } from "vitest";

import { queryCatalog } from "./catalog-engine";
import { matchesQuery, stem } from "./search";

const BOOTS = "Сапоги защитные утеплённые на ПУ/ПУ подошве с металлическим подноском";
const SUIT = "Костюм зимний Фаворит-1 (тк.Смесовая,210) брюки, т.серый/св.серый";
const LIQUID = "Жидкость незамерзающая −30 °C, канистра 5 л Автохимия ГК Сириус";

describe("поиск", () => {
  it("не зависит от порядка слов", () => {
    expect(matchesQuery(SUIT, "костюм зимний")).toBe(true);
    expect(matchesQuery(SUIT, "зимний костюм")).toBe(true);
  });

  it("не зависит от рода и падежа", () => {
    expect(matchesQuery(SUIT, "зимняя")).toBe(true);
    expect(matchesQuery(SUIT, "костюмы")).toBe(true);
    expect(matchesQuery(BOOTS, "утепленный сапог")).toBe(true);
  });

  it("не зависит от «ё» и регистра", () => {
    expect(matchesQuery(BOOTS, "УТЕПЛЁННЫЕ")).toBe(true);
    expect(matchesQuery(BOOTS, "утепленные")).toBe(true);
  });

  it("понимает бытовые названия", () => {
    expect(matchesQuery(LIQUID, "незамерзайка")).toBe(true);
    expect(matchesQuery(LIQUID, "омывайка")).toBe(true);
    expect(matchesQuery(LIQUID, "антифриз")).toBe(true);
  });

  it("требует все слова запроса, а не любое", () => {
    expect(matchesQuery(SUIT, "костюм летний")).toBe(false);
    expect(matchesQuery(BOOTS, "сапоги кирзовые")).toBe(false);
  });

  it("ищет по артикулу и его началу", () => {
    expect(matchesQuery("Сапоги 1200101", "1200101")).toBe(true);
    expect(matchesQuery("Сапоги 1200101", "12001")).toBe(true);
    expect(matchesQuery("Сапоги 1200101", "9999")).toBe(false);
  });

  it("не режет короткие слова до неузнаваемости", () => {
    expect(stem("соль")).toBe("соль");
    expect(stem("мост")).toBe("мост");
    expect(stem("зимний")).toBe("зимн");
    expect(stem("утепленные")).toBe("утепленн");
  });

  it("пустой запрос ничего не отсекает", () => {
    expect(matchesQuery(BOOTS, "   ")).toBe(true);
  });
});

describe("поиск в выдаче каталога", () => {
  function titles(q: string) {
    return queryCatalog({ q, perPage: 60 }).items.map((item) => item.title);
  }

  it("находит незамерзайку по бытовому названию", () => {
    expect(titles("незамерзайка").some((title) => /незамерзающая/i.test(title))).toBe(
      true,
    );
  });

  it("находит костюм при обратном порядке слов", () => {
    expect(titles("зимний костюм").length).toBeGreaterThan(0);
    expect(titles("зимний костюм").every((title) => /костюм/i.test(title))).toBe(true);
  });

  it("ищет по производителю и по типу товара", () => {
    expect(titles("сириус").length).toBeGreaterThan(0);
    expect(titles("бытовая химия").length).toBeGreaterThan(0);
  });

  it("на бессмысленный запрос отдаёт пустую выдачу, а не весь каталог", () => {
    expect(queryCatalog({ q: "квадрокоптер" }).total).toBe(0);
  });
});
