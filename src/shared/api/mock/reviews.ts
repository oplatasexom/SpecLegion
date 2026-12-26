import type {
  ProductReview,
  ProductReviewDraft,
  ProductReviewPage,
  Rating,
  ReviewSort,
  ReviewSummary,
} from "@/shared/api/types";

import type { Family } from "./dictionaries";
import { familyOf } from "./dictionaries";
import { allOrders } from "./orders";
import { authorName } from "./profile";
import type { MockProduct } from "./types";

const EPOCH = Date.parse("2026-07-20T12:00:00+03:00");
const DAY = 86_400_000;

const AUTHORS = [
  "Сергей М.",
  "Ирина К.",
  "Алексей П.",
  "Дмитрий В.",
  "Ольга С.",
  "Николай Т.",
  "Марина Л.",
  "Владимир Ж.",
  "Екатерина Р.",
  "Павел Д.",
  "Анна Г.",
  "Роман Ф.",
];

const TEXTS: Record<Family, string[]> = {
  shoes: [
    "Взяли на бригаду из двенадцати человек, отходили сезон на улице — ни один шов не разошёлся.",
    "Носка тяжёлая, каждый день по стройке. Подошва держит, нога не устаёт к вечеру.",
    "Брали на склад-холодильник. Ноги не мёрзнут, но с тёплым носком — обязательно.",
    "Заказ приехал за два дня, размер подошёл по таблице. Претензий нет.",
    "Кожа мягкая, разносились за неделю. Подносок чувствуется, но не давит.",
    "Второй раз берём этот же артикул — предыдущая пара отработала полтора года.",
    "Шнуровка держит, блочки не выдрало за зиму. Для своей цены отлично.",
    "Стелька съёмная, сушим на батарее — к утру сухие.",
    "На бетоне не скользят, проверяли по мокрому полу в цеху.",
    "Взяли пять пар, все размеры совпали с таблицей на сайте.",
  ],
  clothes: [
    "Ткань плотная, после промышленной стирки не села и цвет не поплыл.",
    "Взяли на отдел, нанесли свой логотип. Сидит аккуратно, работники довольны.",
    "Зимой в −20 в этом костюме нормально, если под низ поддеть флиску.",
    "Карманы удобные, светоотражающие полосы яркие — в сумерках видно издалека.",
    "Размер в размер по таблице, рост брали больший — рукава как надо.",
    "Заказывали двадцать комплектов, отгрузили в срок и с закрывающими документами.",
    "Молния крепкая, за сезон ни одного возврата от работников.",
    "Ткань не пропускает ветер, в цеху с открытыми воротами это чувствуется.",
    "Брали на межсезонье, носим и весной, и осенью — универсальный вариант.",
    "Подшивали под рост, ткань нормально ведёт себя на машинке.",
  ],
  gear: [
    "Пришло без повреждений, упаковано нормально. Работает как заявлено.",
    "Цена ниже, чем у соседей, и отгрузили со склада в тот же день.",
    "Брали для парка машин, взяли сразу объёмом — дали складскую цену.",
    "Качество соответствует описанию, документы для бухгалтерии прислали сразу.",
    "Пользуемся вторую зиму, нареканий нет.",
    "Менеджер помог подобрать по применимости, не ошиблись с выбором.",
  ],
};

const PROS: Record<Family, string[]> = {
  shoes: ["Тёплые, подносок жёсткий", "Не скользит", "Удобная колодка", "Цена"],
  clothes: ["Плотная ткань", "Не мнётся", "Много карманов", "Хорошо сидит"],
  gear: ["Цена", "Быстрая отгрузка", "Соответствует описанию", "Удобная упаковка"],
};

const CONS: Record<Family, (string | null)[]> = {
  shoes: ["Маломерят на размер", "Тяжеловаты", null],
  clothes: ["Рукава длинноваты", "Хотелось бы капюшон потеплее", null],
  gear: ["Долго ждали доставку", "Упаковка помялась", null],
};

function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: readonly T[], random: number): T {
  return items[Math.floor(random * items.length) % items.length]!;
}

export function distributionOf(value: number, count: number) {
  const gap = Math.min(Math.max(5 - value, 0), 1);
  const shares = [
     1 - 0.8 * gap,
     0.67 * gap,
     0.08 * gap,
     0.03 * gap,
     0.02 * gap,
  ];

  const exact = shares.map((share) => share * count);
  const counts = exact.map((item) => Math.floor(item));
  let rest = count - counts.reduce((sum, item) => sum + item, 0);

  const order = exact
    .map((item, index) => ({ index, fraction: item - Math.floor(item) }))
    .sort((a, b) => b.fraction - a.fraction);

  for (const { index } of order) {
    if (rest <= 0) break;
    counts[index] += 1;
    rest -= 1;
  }

  return counts.map((item, index) => ({ stars: 5 - index, count: item }));
}

function baseSummary(product: MockProduct): ReviewSummary {
  return {
    value: product.rating.value,
    count: product.rating.count,
    distribution: distributionOf(product.rating.value, product.rating.count),
  };
}

export function summaryOf(product: MockProduct): ReviewSummary {
  const base = baseSummary(product);
  const own = ownReview(product.id);
  if (!own) return base;

  const count = base.count + 1;

  return {
    value: (base.value * base.count + own.rating) / count,
    count,
    distribution: base.distribution.map((bucket) =>
      bucket.stars === own.rating ? { ...bucket, count: bucket.count + 1 } : bucket,
    ),
  };
}

export function ratingOf(product: MockProduct): Rating {
  const { value, count } = summaryOf(product);
  return { value, count };
}

const cache = new Map<number, ProductReview[]>();

function generatedReviews(product: MockProduct): ProductReview[] {
  const cached = cache.get(product.id);
  if (cached) return cached;

  const family = familyOf(product.categorySlug);
  const random = seeded(product.id * 7919 + product.rating.count);

  const stars = baseSummary(product).distribution.flatMap((bucket) =>
    Array.from({ length: bucket.count }, () => bucket.stars),
  );

  const shuffled = stars
    .map((rating) => ({ rating, weight: random() }))
    .sort((a, b) => a.weight - b.weight);

  const texts = TEXTS[family];

  const reviews = shuffled.map(({ rating }, index) => {
    const cons = pick(CONS[family], random());

    return {
      id: product.id * 1000 + index,
      author: AUTHORS[(index * 7 + product.id) % AUTHORS.length]!,
      rating,
      publishedAt: new Date(
        EPOCH - (index * 6 + Math.floor(random() * 5)) * DAY,
      ).toISOString(),
      text: texts[(index * 7 + product.id) % texts.length]!,
      pros: rating >= 4 ? pick(PROS[family], random()) : null,
      cons: rating >= 5 ? null : (cons ?? null),
      verified: random() < 0.82,
    } satisfies ProductReview;
  });

  cache.set(product.id, reviews);
  return reviews;
}

const STORE = Symbol.for("speclegion.mock.reviews");

type ReviewStore = { own: Map<number, ProductReview>; nextId: number };

const globalStore = globalThis as unknown as Record<symbol, ReviewStore | undefined>;

const store: ReviewStore = (globalStore[STORE] ??= {
  own: new Map<number, ProductReview>(),
  nextId: 900_000,
});

export function ownReview(productId: number): ProductReview | null {
  return store.own.get(productId) ?? null;
}

export function ownReviews(): { productId: number; review: ProductReview }[] {
  return [...store.own]
    .map(([productId, review]) => ({ productId, review }))
    .sort((a, b) => Date.parse(b.review.publishedAt) - Date.parse(a.review.publishedAt));
}

export function reviewsOf(product: MockProduct): ProductReview[] {
  const own = ownReview(product.id);
  const generated = generatedReviews(product);
  return own ? [own, ...generated] : generated;
}

function purchased(productId: number): boolean {
  return allOrders().some(
    (order) =>
      order.status === "delivered" &&
      order.items.some((item) => item.id === productId),
  );
}

type CreateReviewResult =
  | { review: ProductReview }
  | { conflict: true };

export function createReview(
  product: MockProduct,
  draft: ProductReviewDraft,
): CreateReviewResult {
  if (store.own.has(product.id)) return { conflict: true };

  const review: ProductReview = {
    id: store.nextId++,
    author: authorName(),
    rating: draft.rating,
    publishedAt: new Date().toISOString(),
    text: draft.text.trim(),
    pros: draft.pros?.trim() || null,
    cons: draft.cons?.trim() || null,
    verified: purchased(product.id),
  };

  store.own.set(product.id, review);
  return { review };
}

const comparators: Record<ReviewSort, (a: ProductReview, b: ProductReview) => number> = {
  new: (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  "rating-desc": (a, b) => b.rating - a.rating,
  "rating-asc": (a, b) => a.rating - b.rating,
};

export function reviewPage(
  product: MockProduct,
  { sort = "new", page = 1, perPage = 5 }: { sort?: ReviewSort; page?: number; perPage?: number },
): ProductReviewPage {
  const items = [...reviewsOf(product)].sort(comparators[sort]);
  const totalPages = Math.ceil(items.length / perPage);
  const current = Math.min(Math.max(page, 1), Math.max(totalPages, 1));
  const start = (current - 1) * perPage;

  return {
    summary: summaryOf(product),
    items: items.slice(start, start + perPage),
    page: current,
    perPage,
    total: items.length,
    totalPages,
  };
}
