import type { UserReview } from "@/shared/api/types";

import { toSummary } from "./catalog-engine";
import { findById } from "./catalog-fixture";
import { authorName } from "./profile";
import { ownReviews } from "./reviews";

type MyReviewDef = {
  id: number;
  productId: number;
  rating: number;
  publishedAt: string;
  text: string;
  pros?: string;
  cons?: string;
};

const DEFS: MyReviewDef[] = [
  {
    id: 9001,
    productId: 107,
    rating: 5,
    publishedAt: "2026-07-16T10:24:00+03:00",
    text: "Брали три комплекта на монтажников. Отработали морозы в январе, никто не жаловался. Ткань после промышленной стирки не села, светоотражающие полосы держатся.",
    pros: "Тёплый, размер в размер по таблице",
    cons: "Молния на куртке тугая первые пару недель",
  },
  {
    id: 9002,
    productId: 102,
    rating: 4,
    publishedAt: "2026-07-14T18:41:00+03:00",
    text: "Пара удобная, разносилась за неделю. На обледенелой площадке держит уверенно. Снял звезду за подкладку: к концу смены нога преет, если работать в помещении.",
    pros: "Не скользят, тёплые",
    cons: "В помещении жарковато",
  },
  {
    id: 9003,
    productId: 112,
    rating: 5,
    publishedAt: "2026-06-30T09:12:00+03:00",
    text: "Второй сезон берём МКР на площадку перед складом. Наледь сходит минут за двадцать, помол ровный, комков нет. Отгрузили в день оплаты, погрузчиком сняли без проблем.",
    pros: "Цена, быстрая отгрузка",
  },
];

function submitted(): UserReview[] {
  return ownReviews().flatMap(({ productId, review }) => {
    const product = findById(productId);
    return product ? [{ ...review, product: toSummary(product) }] : [];
  });
}

function fixture(): UserReview[] {
  return DEFS.flatMap((def) => {
    const product = findById(def.productId);
    if (!product) return [];

    return [
      {
        id: def.id,
        author: authorName(),
        rating: def.rating,
        publishedAt: def.publishedAt,
        text: def.text,
        pros: def.pros ?? null,
        cons: def.cons ?? null,
        verified: true,
        product: toSummary(product),
      },
    ];
  });
}

export function myReviews(): UserReview[] {
  return [...submitted(), ...fixture()];
}
