import type { ProductSummary, RelatedKind } from "@/shared/api/types";

import { toSummary } from "./catalog-engine";
import { catalog } from "./catalog-fixture";
import type { MockProduct } from "./types";

function available(items: MockProduct[]): MockProduct[] {
  return items.filter((item) => item.inStock);
}

function similar(product: MockProduct): MockProduct[] {
  return available(catalog)
    .filter((item) => item.id !== product.id && item.type === product.type)
    .sort((a, b) => {
      const byPrice =
        Math.abs(a.price.amount - product.price.amount) -
        Math.abs(b.price.amount - product.price.amount);
      return byPrice || b.popularity - a.popularity;
    });
}

function boughtTogether(product: MockProduct): MockProduct[] {
  const inStock = available(catalog);

  const sameCategory = inStock.filter(
    (item) => item.categorySlug === product.categorySlug && item.type !== product.type,
  );

  const fallback = inStock.filter(
    (item) => item.categorySlug !== product.categorySlug && item.id !== product.id,
  );

  return [...sameCategory, ...fallback].sort((a, b) => b.popularity - a.popularity);
}

export function relatedProducts(
  product: MockProduct,
  kind: RelatedKind,
  limit: number,
): ProductSummary[] {
  const pool = kind === "similar" ? similar(product) : boughtTogether(product);
  return pool.slice(0, limit).map(toSummary);
}
