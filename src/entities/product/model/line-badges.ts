import type { Badge, ProductSummary } from "@/shared/api/types";
import { isLimitedStock } from "@/shared/lib/stock";

export function lineBadges(product: ProductSummary): Badge[] {
  const badges: Badge[] = [];

  const sale = product.badges.find((badge) => badge.kind === "sale");
  if (sale) badges.push(sale);

  if (product.postpaid) {
    badges.push({ kind: "postpaid", label: "Постоплата" });
  }

  if (product.inStock && isLimitedStock(product.stockCount)) {
    badges.push({ kind: "limited", label: "Количество ограничено" });
  }

  return badges;
}
