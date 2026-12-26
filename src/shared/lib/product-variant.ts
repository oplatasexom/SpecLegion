import type {
  Money,
  ProductSummary,
  VariantGroup,
  VariantOption,
} from "@/shared/api/types";

type SelectedVariants = Record<string, VariantOption>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function selectVariants(
  groups: VariantGroup[],
  params: Record<string, string | string[] | undefined> = {},
): SelectedVariants {
  const selected: SelectedVariants = {};

  for (const group of groups) {
    const fromUrl = first(params[group.code]);
    const option =
      group.options.find((item) => item.value === fromUrl) ??
      group.options.find((item) => item.available);

    if (option) selected[group.code] = option;
  }

  return selected;
}

export function priceOf(
  product: { price: Money; oldPrice?: Money | null },
  groups: VariantGroup[],
  selected: SelectedVariants,
): { price: Money; oldPrice: Money | null } {
  for (const group of groups) {
    const option = selected[group.code];
    if (option?.price) {
      return { price: option.price, oldPrice: option.oldPrice ?? null };
    }
  }

  return { price: product.price, oldPrice: product.oldPrice ?? null };
}

export function hasOwnPrices(group: VariantGroup): boolean {
  return group.options.some((option) => option.price != null);
}

export function variantIdOf(groups: VariantGroup[], selected: SelectedVariants) {
  const params = new URLSearchParams();
  for (const { code } of groups) {
    if (selected[code]) params.set(code, selected[code].value);
  }
  return params.toString() || undefined;
}

export function applyVariant(
  product: ProductSummary,
  groups: VariantGroup[],
  selected: SelectedVariants,
): ProductSummary {
  if (!groups.length) return product;
  const options = Object.values(selected);
  const title =
    options.find((option) => option.productTitle)?.productTitle ?? product.title;
  const weight = options.find((option) => option.weight !== undefined)?.weight;
  const available = groups.every((group) => selected[group.code]?.available);
  return {
    ...product,
    ...priceOf(product, groups, selected),
    title,
    weight: weight === undefined ? product.weight : weight,
    variantId: variantIdOf(groups, selected),
    variantLabel: groups
      .map((group) => `${group.title}: ${selected[group.code]?.label ?? "—"}`)
      .join(", "),
    inStock: product.inStock && available,
    stockLabel: available ? product.stockLabel : "Вариант недоступен",
  };
}

export function resolveVariant(
  product: ProductSummary,
  groups: VariantGroup[],
  variantId?: string,
) {
  const params = Object.fromEntries(new URLSearchParams(variantId));
  const result = applyVariant(product, groups, selectVariants(groups, params));
  if (variantId != null && variantId !== result.variantId) return null;
  return result;
}

export function lineKey(productId: number, variantId?: string) {
  return variantId ? `${productId}:${variantId}` : productId;
}
