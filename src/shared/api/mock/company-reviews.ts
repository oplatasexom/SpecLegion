import type {
  Review,
  ReviewAttachment,
  ReviewDraft,
  ReviewList,
} from "@/shared/api/types";

const SEED: Review[] = [
  {
    id: 3,
    company: null,
    author: "Сергей Мироненко",
    rating: 4,
    publishedAt: "2025-05-02T18:05:00+03:00",
    text: "Брал зимние ботинки и краги для себя, забирал со склада на Обском. Размер по таблице подошёл, консультант помог выбрать между двумя моделями и не навязывал дороже. Снял звезду за то, что склад работает до шести — после смены успеть тяжело.",
    attachment: null,
    url: null,
  },
  {
    id: 2,
    company: "ООО «Дон-Строй-Ресурс»",
    author: "Каменева О.В.",
    rating: 5,
    publishedAt: "2025-03-11T10:40:00+03:00",
    text: "Одевали бригаду из сорока человек к весенне-летнему сезону. Подобрали размеры по нашим замерам, нанесли логотип на куртки и жилеты, отгрузили одной поставкой в оговорённый срок. Отдельное спасибо за закрывающие документы — пришли вместе с грузом, бухгалтерию не пришлось дёргать.",
    attachment: null,
    url: null,
  },
  {
    id: 1,
    company: "ООО «Промметсервис-М»",
    author: "Безгубов Д.А.",
    rating: 5,
    publishedAt: "2024-12-24T12:12:00+03:00",
    text: "ООО «Промметсервис-М» в лице генерального директора Безгубова Дмитрия Анатольевича выражает благодарность компании «СпецЛегион» за плодотворное сотрудничество в сфере поставок спецодежды, обуви и СИЗ для наших сотрудников. Мы высоко ценим работу с Вашей компанией, благодарим за сотрудничество и взаимопонимание.",
    attachment: null,
    url: null,
  },
];

const STORE = Symbol.for("speclegion.mock.company-reviews");

const globalStore = globalThis as unknown as Record<symbol, Review[] | undefined>;

const submitted: Review[] = (globalStore[STORE] ??= []);

function all(): Review[] {
  return [...submitted, ...SEED];
}

function averageRating(items: Review[]): number {
  if (items.length === 0) return 0;
  const sum = items.reduce((total, review) => total + review.rating, 0);
  return Math.round((sum / items.length) * 10) / 10;
}

export function companyReviews(limit?: number): ReviewList {
  const items = all();

  return {
    items: limit == null ? items : items.slice(0, limit),
    total: items.length,
    rating: { value: averageRating(items), count: items.length },
  };
}

export function createCompanyReview(
  draft: Omit<ReviewDraft, "file">,
  attachment: ReviewAttachment | null = null,
): Review {
  const review: Review = {
    id: Math.max(0, ...all().map((item) => item.id)) + 1,
    company: draft.company?.trim() || null,
    author: draft.author.trim(),
    rating: draft.rating,
    publishedAt: new Date().toISOString(),
    text: draft.text.trim(),
    attachment,
    url: null,
  };

  submitted.unshift(review);
  return review;
}
