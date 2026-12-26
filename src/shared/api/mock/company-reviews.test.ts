import { describe, expect, it } from "vitest";

import { companyReviews, createCompanyReview } from "./company-reviews";

const draft = {
  author: "  Пётр Иванов  ",
  company: null,
  rating: 5,
  text: "  Отгрузили сорок пар за два дня, размеры совпали с таблицей.  ",
  consent: true as const,
};

describe("реестр отзывов о компании", () => {
  it("кладёт новый отзыв первым и обновляет счётчик", () => {
    const before = companyReviews();
    const created = createCompanyReview(draft);
    const after = companyReviews();

    expect(after.total).toBe(before.total + 1);
    expect(after.items[0]!.id).toBe(created.id);
    expect(after.items[0]!.author).toBe("Пётр Иванов");
    expect(after.items[0]!.text).toBe(
      "Отгрузили сорок пар за два дня, размеры совпали с таблицей.",
    );
  });

  it("выдаёт свободный номер, а не занятый чужим отзывом", () => {
    const ids = companyReviews().items.map((review) => review.id);
    const created = createCompanyReview(draft);

    expect(ids).not.toContain(created.id);
  });

  it("считает среднюю оценку по тем же отзывам, что показаны", () => {
    const { items, rating } = companyReviews();
    const average =
      items.reduce((sum, review) => sum + review.rating, 0) / items.length;

    expect(rating.count).toBe(items.length);
    expect(rating.value).toBeCloseTo(Math.round(average * 10) / 10, 5);
  });

  it("пустое название организации превращает в частное лицо", () => {
    const created = createCompanyReview({ ...draft, company: "   " });
    expect(created.company).toBeNull();
  });

  it("обрезает выдачу лимитом, но общее число оставляет настоящим", () => {
    const limited = companyReviews(2);

    expect(limited.items).toHaveLength(2);
    expect(limited.total).toBeGreaterThan(2);
  });
});
