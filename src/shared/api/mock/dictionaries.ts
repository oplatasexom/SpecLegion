import type { Badge, BadgeKind } from "@/shared/api/types";
import { isLimitedStock } from "@/shared/lib/stock";

export const BRANDS = [
  { value: "gk-sirius", label: "ГК Сириус" },
  { value: "gk-spetsobedinenie", label: "ГК Спецобъединение" },
  { value: "fakel-spetsodezhda", label: "Факел-спецодежда" },
  { value: "expert-spetsodezhda", label: "Эксперт спецодежда" },
] as const;

export const AVAILABILITY = [
  { value: "in-stock", label: "В наличии" },
  { value: "low", label: "Осталось мало" },
  { value: "expected", label: "Ожидается" },
] as const;

export const OFFERS = [
  { value: "hit", label: "Хит продаж" },
  { value: "recommended", label: "Рекомендуем" },
  { value: "sale", label: "Со скидкой" },
  { value: "new", label: "Новинки" },
] as const;

const BADGE_LABELS: Record<BadgeKind, string> = {
  stock: "В наличии",
  hit: "Хит",
  recommended: "Рекомендуем",
  sale: "Скидка",
  new: "Новинка",
  postpaid: "Постоплата",
  limited: "Количество ограничено",
};

export function badges(...kinds: BadgeKind[]): Badge[] {
  return kinds.map((kind) => ({ kind, label: BADGE_LABELS[kind] }));
}

const WEIGHTS: Record<string, number> = {
  bandana: 0.05,
  bahily: 0.5,
  belyo: 0.45,
  bluza: 0.4,
  bryuki: 0.6,
  galstuk: 0.05,
  "golovnoy-ubor": 0.15,
  dzhemper: 0.5,
  zhilet: 0.4,
  kombinezon: 1.2,
  kostyum: 1.6,
  kurtka: 1.4,
  polukombinezon: 1.1,
  halat: 0.5,
  sapogi: 2.1,
  botinki: 1.8,
  krossovki: 1.1,
  kaska: 0.4,
  ochki: 0.08,
  respirator: 0.3,
  naushniki: 0.25,
  perchatki: 0.08,
  kragi: 0.25,
  ognetushitel: 5.2,
  "pozharnyy-shkaf": 14,
  rukav: 9,
  himiya: 5.3,
  avtohimiya: 5.2,
  protivogololednye: 25,
  inventar: 4.5,
  upakovka: 2.4,
  shurupovert: 1.8,
  pila: 5.4,
  perforator: 4.2,
  truba: 12,
  kamen: 18,
  osveshchenie: 2.6,
  zapchast: 6.5,
  znak: 0.2,
  aptechka: 1.4,
  stellazh: 32,
  urna: 16,
};

export function weightOf(type: string): number | null {
  return WEIGHTS[type] ?? null;
}

const POSTPAID_MAX_WEIGHT = 15;

const POSTPAID_MAX_AMOUNT = 20_000;

export function isPostpaid(product: {
  inStock: boolean;
  weight: number | null;
  amount: number;
}): boolean {
  if (!product.inStock) return false;
  if (product.amount > POSTPAID_MAX_AMOUNT) return false;
  return product.weight != null && product.weight <= POSTPAID_MAX_WEIGHT;
}

export function stockCountOf(
  availability: string,
  id: number,
): number | null {
  if (availability === "expected") return null;
  if (availability === "low") return 3 + (id % 9);
  return 60 + (id % 240);
}

export function stockNoteOf(
  availability: string,
  stockCount: number | null,
): string | null {
  if (availability === "expected") return "Ожидается";
  if (isLimitedStock(stockCount)) return `Осталось ${stockCount}`;
  return null;
}

export type Family = "shoes" | "clothes" | "gear";

export function familyOf(categorySlug: string): Family {
  if (categorySlug === "spetsobuv") return "shoes";
  if (categorySlug === "spetsodezhda") return "clothes";
  return "gear";
}

export function brandTitle(slug: string): string {
  return BRANDS.find((brand) => brand.value === slug)?.label ?? slug;
}

const TRANSLIT: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ё: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .split("")
    .map((letter) => TRANSLIT[letter] ?? letter)
    .join("")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function articleOf(id: number): string {
  return String(1200000 + id);
}
