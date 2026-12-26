"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartMutation } from "@/shared/api/types";
import { lineKey } from "@/shared/lib/product-variant";

type CartLine = CartMutation & { selected: boolean };
export type LineKey = ReturnType<typeof lineKey>;

function keyOf(line: CartLine) {
  return lineKey(line.productId, line.variantId);
}

export function quantityOf(lines: CartLine[], productId: number) {
  return lines.reduce(
    (sum, line) => (line.productId === productId ? sum + line.quantity : sum),
    0,
  );
}

type CartStore = {
  lines: CartLine[];
  hydrated: boolean;
  markHydrated: () => void;
  add: (
    productId: number,
    quantity?: number,
    variantId?: string,
    stockCount?: number | null,
  ) => void;
  setQuantity: (key: LineKey, quantity: number) => void;
  remove: (key: LineKey) => void;
  removeMany: (keys: LineKey[]) => void;
  toggleSelected: (key: LineKey) => void;
  setSelected: (keys: LineKey[], selected: boolean) => void;
  clear: () => void;
};

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      lines: [],
      hydrated: false,

      markHydrated: () => set({ hydrated: true }),

      add: (productId, quantity = 1, variantId, stockCount) =>
        set((state) => {
          if (!Number.isSafeInteger(quantity) || quantity < 1) return state;
          if (
            stockCount != null &&
            quantityOf(state.lines, productId) + quantity > stockCount
          )
            return state;
          const existing = state.lines.find(
            (line) => keyOf(line) === lineKey(productId, variantId),
          );
          if (!existing)
            return {
              lines: [
                ...state.lines,
                { productId, variantId, quantity, selected: true },
              ],
            };
          return {
            lines: state.lines.map((line) =>
              line === existing
                ? { ...line, quantity: line.quantity + quantity }
                : line,
            ),
          };
        }),

      setQuantity: (key, quantity) =>
        set(({ lines }) => ({
          lines:
            quantity <= 0
              ? lines.filter((line) => keyOf(line) !== key)
              : lines.map((line) =>
                  keyOf(line) === key ? { ...line, quantity } : line,
                ),
        })),

      remove: (key) =>
        set(({ lines }) => ({ lines: lines.filter((line) => keyOf(line) !== key) })),

      removeMany: (keys) =>
        set(({ lines }) => {
          const drop = new Set(keys);
          return { lines: lines.filter((line) => !drop.has(keyOf(line))) };
        }),

      toggleSelected: (key) =>
        set(({ lines }) => ({
          lines: lines.map((line) =>
            keyOf(line) === key ? { ...line, selected: !line.selected } : line,
          ),
        })),

      setSelected: (keys, selected) =>
        set(({ lines }) => {
          const touch = new Set(keys);
          return {
            lines: lines.map((line) =>
              touch.has(keyOf(line)) ? { ...line, selected } : line,
            ),
          };
        }),

      clear: () => set({ lines: [] }),
    }),
    {
      name: "speclegion:cart",
      version: 1,
      migrate: (persisted, version) => {
        const state = persisted as { lines?: Partial<CartLine>[] } | undefined;
        if (version >= 1 || !state?.lines) return state as { lines: CartLine[] };

        return {
          lines: state.lines.map((line) => ({
            productId: line.productId!,
            quantity: line.quantity ?? 1,
            selected: true,
          })),
        };
      },
      partialize: (state) => ({ lines: state.lines }),
      onRehydrateStorage: () => (state) => {
        state?.markHydrated();
      },
    },
  ),
);

export function useCartCount(): number {
  return useCart((s) =>
    s.hydrated ? s.lines.reduce((sum, l) => sum + l.quantity, 0) : 0,
  );
}

export function useCartPosition(
  productId: number,
  variantId?: string,
  stockCount?: number | null,
  isDefaultVariant = false,
) {
  const legacy = useCart(
    (s) =>
      s.hydrated &&
      isDefaultVariant &&
      s.lines.some((line) => line.productId === productId && !line.variantId),
  );
  const storedVariant = legacy ? undefined : variantId;
  const key = lineKey(productId, storedVariant);
  const quantity = useCart((s) =>
    s.hydrated ? (s.lines.find((line) => keyOf(line) === key)?.quantity ?? 0) : 0,
  );
  const total = useCart((s) => (s.hydrated ? quantityOf(s.lines, productId) : 0));
  const add = useCart((s) => s.add);
  return {
    key,
    quantity,
    total,
    full: stockCount != null && total >= stockCount,
    max: stockCount == null ? null : Math.max(0, stockCount - total + quantity),
    add: () => add(productId, 1, storedVariant, stockCount),
  };
}
