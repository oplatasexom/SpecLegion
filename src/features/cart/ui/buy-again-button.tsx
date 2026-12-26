"use client";

import { Button } from "@/shared/ui/button";

import { useCartPosition } from "../model/cart-store";

export function BuyAgainButton({
  productId,
  variantId,
  stockCount,
  title,
  inStock,
  className,
}: {
  productId: number;
  variantId?: string;
  stockCount: number | null;
  title: string;
  inStock: boolean;
  className?: string;
}) {
  const {
    quantity: inCart,
    full,
    add,
  } = useCartPosition(productId, variantId, stockCount);

  if (!inStock) {
    return (
      <Button variant="outline" disabled className={className}>
        Нет в наличии
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      onClick={add}
      disabled={full}
      aria-label={`Купить снова: ${title}`}
      className={className}
    >
      {inCart > 0 ? `В корзине: ${inCart}` : "Купить снова"}
    </Button>
  );
}
