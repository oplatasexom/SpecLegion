"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { catalogApi } from "@/shared/api/catalog-client";
import type { ProductSummary } from "@/shared/api/types";

import { lineKey, resolveVariant } from "@/shared/lib/product-variant";
import { useCart, quantityOf, type LineKey } from "./cart-store";

export type CartEntry = {
  key: LineKey;
  max: number | null;
  product: ProductSummary;
  quantity: number;
  selected: boolean;
};

type CartContents = {
  available: CartEntry[];
  unavailable: CartEntry[];
  isLoading: boolean;
  isError: boolean;
  retry: () => void;
};

const EMPTY: never[] = [];

export function useCartProducts(): CartContents {
  const lines = useCart((state) => (state.hydrated ? state.lines : EMPTY));

  const ids = useMemo(() => [...new Set(lines.map((line) => line.productId))], [lines]);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["cart-products", ids],
    enabled: ids.length > 0,
    staleTime: 60 * 1000,
    queryFn: async () => {
      const { data, error } = await catalogApi.GET("/products", {
        params: { query: { ids } },
      });
      if (error || !data) throw new Error("Не удалось загрузить товары корзины");
      return data.items;
    },
  });

  return useMemo(() => {
    const byId = new Map((data ?? []).map((product) => [product.id, product]));

    const available: CartEntry[] = [];
    const unavailable: CartEntry[] = [];

    for (const line of lines) {
      const base = byId.get(line.productId);
      if (!base) continue;

      const product = resolveVariant(base, base.variants ?? [], line.variantId) ?? {
        ...base,
        inStock: false,
        stockLabel: "Вариант недоступен",
        variantId: line.variantId,
      };
      const max =
        product.stockCount == null
          ? null
          : Math.max(
              0,
              product.stockCount - quantityOf(lines, line.productId) + line.quantity,
            );
      const entry = {
        key: lineKey(line.productId, line.variantId),
        max,
        product,
        quantity: line.quantity,
        selected: line.selected,
      };
      (product.inStock ? available : unavailable).push(entry);
    }

    return {
      available,
      unavailable,
      isLoading: ids.length > 0 && isPending,
      isError,
      retry: () => void refetch(),
    };
  }, [data, lines, ids.length, isPending, isError, refetch]);
}

export function selectedEntries(contents: CartContents): CartEntry[] {
  return contents.available.filter((entry) => entry.selected);
}

export type CartTotals = {
  count: number;
  positions: number;
  amount: number;
  oldAmount: number;
  weight: number | null;
  from: boolean;
};

export function cartTotals(entries: CartEntry[]): CartTotals {
  let count = 0;
  let amount = 0;
  let oldAmount = 0;
  let weight = 0;
  let weighed = 0;
  let from = false;

  for (const { product, quantity } of entries) {
    count += quantity;
    amount += product.price.amount * quantity;
    oldAmount += (product.oldPrice?.amount ?? product.price.amount) * quantity;
    from ||= product.price.from;

    if (product.weight != null) {
      weight += product.weight * quantity;
      weighed += 1;
    }
  }

  return {
    count,
    positions: entries.length,
    amount,
    oldAmount,
    weight:
      weighed === 0 || weighed !== entries.length
        ? null
        : Math.round(weight * 1000) / 1000,
    from,
  };
}
