import { describe, expect, it } from "vitest";

import { searchPlaces } from "./geo-places";

describe("searchPlaces", () => {
  it("находит улицу по одному слову из названия", () => {
    const [first] = searchPlaces("нагибина");

    expect(first?.label).toBe("пр. Михаила Нагибина, Ростов-на-Дону");
    expect(first?.kind).toBe("street");
  });

  it("не зависит от приставки «ул.» и регистра", () => {
    const withPrefix = searchPlaces("ул. Зорге");
    const without = searchPlaces("зорге");

    expect(withPrefix[0]?.id).toBe("rnd-zorge");
    expect(withPrefix[0]?.id).toBe(without[0]?.id);
  });

  it("считает «ё» и «е» одной буквой", () => {
    expect(searchPlaces("королева")[0]?.id).toBe("rnd-koroleva");
    expect(searchPlaces("будённовский")[0]?.id).toBe("rnd-budennovskiy");
  });

  it("ставит город выше улиц этого города", () => {
    const [first] = searchPlaces("таганрог");

    expect(first?.kind).toBe("city");
    expect(first?.label).toBe("Таганрог");
  });

  it("ценит попадание в название выше попадания в город", () => {
    const labels = searchPlaces("таганрог", 3).map((place) => place.label);

    expect(labels[1]).toBe("ул. Таганрогская, Ростов-на-Дону");
  });

  it("сужает выдачу, когда к улице добавили город", () => {
    const found = searchPlaces("ленина аксай");

    expect(found).toHaveLength(1);
    expect(found[0]?.label).toBe("пр. Ленина, Аксай");
  });

  it("требует совпадения каждого слова запроса", () => {
    expect(searchPlaces("зорге таганрог")).toEqual([]);
  });

  it("отдаёт координаты, по которым считается расстояние", () => {
    const [place] = searchPlaces("батайск");

    expect(place?.lat).toBeCloseTo(47.1389, 3);
    expect(place?.lon).toBeCloseTo(39.7519, 3);
  });

  it("уважает limit", () => {
    expect(searchPlaces("ростов").length).toBeGreaterThan(3);
    expect(searchPlaces("ростов", 3)).toHaveLength(3);
  });

  it("на запрос из одних приставок ничего не ищет", () => {
    expect(searchPlaces("   ")).toEqual([]);
    expect(searchPlaces("ул.")).toEqual([]);
  });
});
