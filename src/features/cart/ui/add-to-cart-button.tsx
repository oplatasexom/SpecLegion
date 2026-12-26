"use client";

import CartIcon from "@/shared/assets/icons/ui/cart.svg";
import { cn } from "@/shared/lib/cn";

import { useCartPosition } from "../model/cart-store";

export function AddToCartButton({
  productId,
  variantId,
  stockCount,
  inStock,
  title,
  className,
}: {
  productId: number;
  variantId?: string;
  stockCount: number | null;
  inStock: boolean;
  title: string;
  className?: string;
}) {
  const {
    total: quantity,
    full,
    add,
  } = useCartPosition(productId, variantId, stockCount, true);

  return (
    <button
      type="button"
      onClick={add}
      disabled={!inStock || full}
      aria-label={
        !inStock
          ? `${title} — нет в наличии`
          : full
            ? `${title} — весь остаток в корзине`
            : quantity > 0
              ? `${title} — в корзине ${quantity} шт., добавить ещё`
              : `Добавить «${title}» в корзину`
      }
      title={
        !inStock
          ? "Нет в наличии"
          : full
            ? "Весь остаток в корзине"
            : quantity > 0
              ? `В корзине: ${quantity}`
              : "Добавить в корзину"
      }
      className={cn(
        "relative inline-flex size-10 shrink-0 items-center justify-center rounded-btn transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        quantity > 0
          ? "bg-accent-500 text-white hover:bg-accent-600"
          : "bg-chip text-brand-900 hover:bg-brand-50 hover:text-brand-500",
        className,
      )}
    >
      <CartIcon className="size-5" aria-hidden />
      {quantity > 0 && (
        <span
          suppressHydrationWarning
          className="absolute -top-1 -right-1 inline-flex min-w-4 items-center justify-center rounded-full bg-brand-900 px-1 text-[10px] leading-4 font-medium text-white"
        >
          {quantity > 99 ? "99+" : quantity}
        </span>
      )}
    </button>
  );
}
