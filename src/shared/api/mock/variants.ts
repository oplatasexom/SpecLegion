import type { Money, VariantGroup, VariantOption } from "@/shared/api/types";

import { familyOf } from "./dictionaries";
import type { MockProduct } from "./types";

export const SHOE_SIZES = ["40", "41", "42", "43", "44", "45", "46"];
export const SUIT_SIZES = ["44-46", "48-50", "52-54", "56-58", "60-62"];
const HEIGHTS = ["170-176", "182-188"];

function options(values: string[], soldOut: string[] = []): VariantOption[] {
  return values.map((value) => ({
    value,
    label: value,
    available: !soldOut.includes(value),
    price: null,
    oldPrice: null,
  }));
}

export function money(amount: number): Money {
  return { amount, currency: "RUB", from: false };
}

export function sizes(values: string[], soldOut: string[] = []): VariantGroup {
  return { code: "size", title: "Размер", options: options(values, soldOut) };
}

export function heights(soldOut: string[] = []): VariantGroup {
  return { code: "height", title: "Рост", options: options(HEIGHTS, soldOut) };
}

export function colors(...items: [value: string, label: string][]): VariantGroup {
  return {
    code: "color",
    title: "Цвет",
    options: items.map(([value, label]) => ({
      value,
      label,
      available: true,
      price: null,
      oldPrice: null,
    })),
  };
}

export function variantsOf(product: MockProduct): VariantGroup[] {
  if (product.detail?.variants) return product.detail.variants;
  if (product.detail) return [];

  const family = familyOf(product.categorySlug);
  if (family === "shoes") {
    return [sizes(SHOE_SIZES, [SHOE_SIZES[product.id % SHOE_SIZES.length]!])];
  }
  if (family === "clothes") {
    return [
      sizes(SUIT_SIZES, [SUIT_SIZES[product.id % SUIT_SIZES.length]!]),
      heights(),
    ];
  }
  return [];
}
