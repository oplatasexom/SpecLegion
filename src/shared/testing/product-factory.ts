import type { ProductSummary } from "@/shared/api/types";

export function makeProduct(overrides: Partial<ProductSummary> = {}): ProductSummary {
  const id = overrides.id ?? 201;

  return {
    id,
    slug: `tovar-${id}`,
    title: `Товар ${id}`,
    article: String(1200000 + id),
    categorySlug: "spetsodezhda",
    price: { amount: 5240, currency: "RUB", from: false },
    oldPrice: null,
    unit: "шт",
    rating: { value: 4.8, count: 42 },
    badges: [{ kind: "hit", label: "Хит" }],
    stockLabel: "В наличии много",
    images: ["/mock/products/item1.png", "/mock/products/item2.png"],
    inStock: true,
    postpaid: true,
    weight: 1.6,
    stockCount: 184,
    ...overrides,
  };
}
