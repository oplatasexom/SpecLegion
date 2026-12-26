"use client";

import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { QuantityStepper } from "@/shared/ui/quantity-stepper";

import { useCart, useCartPosition } from "../model/cart-store";

export function CartControls({
  productId,
  variantId,
  isDefaultVariant,
  title,
  inStock,
  stockCount,
  className,
}: {
  productId: number;
  variantId?: string;
  isDefaultVariant?: boolean;
  title: string;
  inStock: boolean;
  stockCount?: number | null;
  className?: string;
}) {
  const { key, quantity, max, full, add } = useCartPosition(
    productId,
    variantId,
    stockCount,
    isDefaultVariant,
  );
  const setQuantity = useCart((state) => state.setQuantity);

  if (!inStock) {
    return (
      <div className={cn("space-y-2", className)}>
        <Button size="lg" variant="outline" className="w-full" disabled>
          Нет в наличии
        </Button>
        <p className="text-center text-xs text-ink-muted">
          Напишите нам — сообщим, когда товар приедет на склад
        </p>
      </div>
    );
  }

  if (quantity === 0) {
    return (
      <Button
        size="lg"
        onClick={add}
        disabled={full}
        aria-label={`Добавить «${title}» в корзину`}
        className={cn("w-full", className)}
      >
        {full ? "Весь остаток в корзине" : "В корзину"}
      </Button>
    );
  }

  return (
    <div className={cn("space-y-2", className)} suppressHydrationWarning>
      <QuantityStepper
        value={quantity}
        max={max}
        size="lg"
        label={`Количество «${title}»`}
        onChange={(next) => setQuantity(key, next)}
        className="flex w-full"
      />

      <Button href={routes.cart()} variant="outline" className="w-full">
        Перейти в корзину
      </Button>
    </div>
  );
}
