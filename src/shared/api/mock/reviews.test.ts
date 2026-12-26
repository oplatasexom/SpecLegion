import { describe, expect, it } from "vitest";

import { catalog, findById } from "./catalog-fixture";
import { myReviews } from "./my-reviews";
import { ordersByStatus } from "./orders";
import { PROFILE } from "./profile";
import {
  createReview,
  distributionOf,
  ownReview,
  ratingOf,
  reviewPage,
  reviewsOf,
  summaryOf,
} from "./reviews";

const product = catalog[0]!;

const purchasedIds = new Set(
  ordersByStatus("completed").flatMap((order) => order.items.map((item) => item.id)),
);

let cursor = catalog.length - 1;

function freshProduct() {
  while (cursor > 0) {
    const candidate = catalog[cursor--]!;
    if (!ownReview(candidate.id) && !purchasedIds.has(candidate.id)) return candidate;
  }
  throw new Error("В реестре не осталось товаров без отзыва");
}

function mean(distribution: { stars: number; count: number }[]): number {
  const total = distribution.reduce((sum, item) => sum + item.count, 0);
  const points = distribution.reduce((sum, item) => sum + item.stars * item.count, 0);
  return points / total;
}

describe("отзывы", () => {
  it("раскладывает рейтинг так, что сумма сходится с числом отзывов", () => {
    for (const value of [4, 4.3, 4.7, 4.9, 5]) {
      for (const count of [1, 7, 42, 137, 212]) {
        const distribution = distributionOf(value, count);
        const sum = distribution.reduce((total, item) => total + item.count, 0);

        expect(sum, `${value} / ${count}`).toBe(count);
      }
    }
  });

  it("держит средний балл гистограммы равным рейтингу карточки", () => {
    for (const value of [4.1, 4.5, 4.8, 4.9]) {
      expect(mean(distributionOf(value, 137))).toBeCloseTo(value, 1);
    }
  });

  it("выдаёт ровно столько отзывов, сколько обещает карточка", () => {
    expect(reviewsOf(product)).toHaveLength(product.rating.count);
    expect(summaryOf(product).count).toBe(product.rating.count);
  });

  it("не меняет отзывы между вызовами", () => {
    expect(reviewsOf(product)).toEqual(reviewsOf(product));
  });

  it("сортирует по дате и по оценке", () => {
    const fresh = reviewPage(product, { sort: "new", perPage: 10 }).items;
    const dates = fresh.map((review) => Date.parse(review.publishedAt));
    expect([...dates].sort((a, b) => b - a)).toEqual(dates);

    const best = reviewPage(product, { sort: "rating-desc", perPage: 10 }).items;
    expect(best[0]!.rating).toBeGreaterThanOrEqual(best.at(-1)!.rating);

    const worst = reviewPage(product, { sort: "rating-asc", perPage: 10 }).items;
    expect(worst[0]!.rating).toBeLessThanOrEqual(worst.at(-1)!.rating);
  });

  it("прижимает страницу за пределами выдачи к последней", () => {
    const page = reviewPage(product, { page: 10_000, perPage: 5 });
    expect(page.page).toBe(page.totalPages);
    expect(page.items.length).toBeGreaterThan(0);
  });

  it("не показывает недостатки у пятёрок", () => {
    const perfect = reviewsOf(product).filter((review) => review.rating === 5);

    expect(perfect.length).toBeGreaterThan(0);
    expect(perfect.every((review) => review.cons === null)).toBe(true);
  });
});

describe("оставленный отзыв", () => {
  it("подписан профилем и встаёт первым в списке", () => {
    const target = freshProduct();

    const result = createReview(target, {
      rating: 5,
      text: "Отходили сезон на улице, ни один шов не разошёлся.",
      pros: "Тёплые",
      cons: null,
    });

    expect("review" in result).toBe(true);

    const created = "review" in result ? result.review : null;
    expect(created?.author).toBe(`${PROFILE.firstName} ${PROFILE.lastName[0]}.`);
    expect(reviewsOf(target)[0]).toEqual(created);
    expect(reviewPage(target, { sort: "new" }).items[0]).toEqual(created);
  });

  it("не принимает второй отзыв о том же товаре", () => {
    const target = freshProduct();

    createReview(target, { rating: 4, text: "Взяли на бригаду, претензий нет." });
    const second = createReview(target, {
      rating: 1,
      text: "А теперь передумал и пишу второй раз.",
    });

    expect(second).toEqual({ conflict: true });
    expect(ownReview(target.id)?.rating).toBe(4);
  });

  it("попадает в счётчик, в гистограмму и в средний балл", () => {
    const target = freshProduct();
    const before = summaryOf(target);

    createReview(target, {
      rating: 1,
      text: "Пришло с браком, менеджер на связь не вышел.",
    });

    const after = summaryOf(target);
    const ones = (summary: typeof after) =>
      summary.distribution.find((bucket) => bucket.stars === 1)!.count;

    expect(after.count).toBe(before.count + 1);
    expect(ones(after)).toBe(ones(before) + 1);
    expect(after.value).toBeLessThan(before.value);

    const sum = after.distribution.reduce((total, item) => total + item.count, 0);
    expect(sum).toBe(after.count);
    expect(reviewsOf(target)).toHaveLength(after.count);
  });

  it("даёт шапке товара ту же цифру, что и сводке над отзывами", () => {
    const target = freshProduct();
    createReview(target, { rating: 2, text: "Размер не совпал с таблицей на сайте." });

    const summary = summaryOf(target);
    expect(ratingOf(target)).toEqual({ value: summary.value, count: summary.count });
  });

  it("отмечает подтверждённой покупкой только то, что действительно покупали", () => {
    const bought = findById([...purchasedIds][0]!)!;
    const notBought = freshProduct();

    const first = createReview(bought, {
      rating: 5,
      text: "Второй сезон подряд берём этот же артикул.",
    });
    const second = createReview(notBought, {
      rating: 5,
      text: "Заказывали для соседнего участка, отзыв с их слов.",
    });

    expect("review" in first && first.review.verified).toBe(true);
    expect("review" in second && second.review.verified).toBe(false);
  });

  it("появляется в «Моих отзывах» вместе с товаром", () => {
    const target = freshProduct();
    createViaForm(target.id);

    const mine = myReviews().find((review) => review.product.id === target.id);

    expect(mine).toBeDefined();
    expect(mine?.product.title).toBe(target.title);
    expect(mine?.text).toContain("держит уверенно");
  });
});

function createViaForm(productId: number) {
  const product = findById(productId)!;
  return createReview(product, {
    rating: 4,
    text: "На обледенелой площадке держит уверенно, разносились за неделю.",
  });
}
