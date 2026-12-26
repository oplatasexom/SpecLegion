import { describe, expect, it } from "vitest";

import { formatPrice, formatProductCount, formatRating, formatWeight } from "./format";

describe("formatPrice", () => {
  it("не пишет «от», даже когда цена помечена как начальная", () => {
    expect(formatPrice({ amount: 5000, currency: "RUB", from: true })).not.toMatch(
      /от/,
    );
    expect(
      formatPrice({ amount: 5000, currency: "RUB", from: true }).replace(/\s/g, " "),
    ).toBe("5 000 ₽");
  });

  it("разбивает разряды и ставит ₽", () => {
    const result = formatPrice({ amount: 7450, currency: "RUB", from: false });
    expect(result.replace(/\s/g, " ")).toBe("7 450 ₽");
  });

  it("не показывает копейки", () => {
    expect(formatPrice({ amount: 5000, currency: "RUB", from: false })).not.toContain(
      ",",
    );
  });
});

describe("formatRating", () => {
  it("выводит один знак после запятой в русском формате", () => {
    expect(formatRating(4.9)).toBe("4,9");
    expect(formatRating(5)).toBe("5,0");
  });
});

describe("formatWeight", () => {
  it("переводит лёгкое в граммы: «0,08 кг» читается как ошибка", () => {
    expect(formatWeight(0.08)).toBe("80 г");
    expect(formatWeight(0.5)).toBe("500 г");
  });

  it("оставляет килограммы от единицы и выше", () => {
    expect(formatWeight(1)).toBe("1 кг");
    expect(formatWeight(2.1)).toBe("2,1 кг");
    expect(formatWeight(118)).toBe("118 кг");
  });

  it("разбивает разряды у тяжёлого", () => {
    expect(formatWeight(1000).replace(/\s/g, " ")).toBe("1 000 кг");
  });

  it("округляет накопленную дробь, а не показывает её целиком", () => {
    expect(formatWeight(0.08 * 3)).toBe("240 г");
  });
});

describe("formatProductCount", () => {
  it.each([
    [1, "товар"],
    [2, "товара"],
    [4, "товара"],
    [5, "товаров"],
    [11, "товаров"],
    [21, "товар"],
    [274, "товара"],
    [731, "товар"],
    [1284, "товара"],
  ])("склоняет %i как «%s»", (count, word) => {
    expect(formatProductCount(count)).toMatch(new RegExp(`${word}$`));
  });
});
