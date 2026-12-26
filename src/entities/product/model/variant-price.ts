import type { ProductDetail } from "@/shared/api/types";
import { formatWeight } from "@/shared/lib/format";
import { applyVariant, selectVariants } from "@/shared/lib/product-variant";

export function selectedProduct(
  product: ProductDetail,
  params: Record<string, string | string[] | undefined>,
): ProductDetail {
  const selected = selectVariants(product.variants, params);
  const summary = applyVariant(product, product.variants, selected);
  const labels = new Map(
    product.variants.map((group) => [group.title, selected[group.code]?.label]),
  );
  return {
    ...product,
    ...summary,
    specs: product.specs.map((group) => ({
      ...group,
      items: group.items.flatMap((item) => {
        if (item.label === "Масса")
          return summary.weight == null
            ? []
            : [{ ...item, value: formatWeight(summary.weight) }];
        const value = labels.get(item.label);
        return value ? [{ ...item, value }] : [item];
      }),
    })),
  };
}
