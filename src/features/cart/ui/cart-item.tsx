"use client";

import { ProductLine } from "@/entities/product/ui/product-line";
import TrashIcon from "@/shared/assets/icons/actions/trash.svg";
import type { ProductSummary } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/shared/ui/checkbox";
import { QuantityStepper } from "@/shared/ui/quantity-stepper";

import { useCart, type LineKey } from "../model/cart-store";

export function CartItem({
  lineKey,
  max,
  product,
  quantity,
  selected,
  favoriteSlot,
  onShowSimilar,
}: {
  lineKey: LineKey;
  max: number | null;
  product: ProductSummary;
  quantity: number;
  selected: boolean;
  favoriteSlot: React.ReactNode;
  onShowSimilar: (product: ProductSummary) => void;
}) {
  const setQuantity = useCart((state) => state.setQuantity);
  const remove = useCart((state) => state.remove);
  const toggleSelected = useCart((state) => state.toggleSelected);

  const available = product.inStock;
  const title = [product.title, product.variantLabel].filter(Boolean).join(", ");

  const removeButton = (
    <button
      type="button"
      aria-label={`Удалить «${title}» из корзины`}
      title="Удалить"
      onClick={() => remove(lineKey)}
      className="inline-flex size-9 items-center justify-center rounded-btn text-ink-muted transition-colors hover:bg-canvas hover:text-accent-500"
    >
      <TrashIcon className="size-5" aria-hidden />
    </button>
  );

  return (
    <ProductLine
      product={product}
      quantity={quantity}
      unavailable={!available}
      selectSlot={
        available ? (
          <Checkbox
            label={`Оплатить «${title}»`}
            hideLabel
            checked={selected}
            onChange={() => toggleSelected(lineKey)}
            className="py-0"
          />
        ) : undefined
      }
      actionsSlot={
        <>
          {favoriteSlot}
          {removeButton}
          {available && (
            <QuantityStepper
              value={quantity}
              max={max}
              size="sm"
              label={`Количество «${title}»`}
              onChange={(next) => setQuantity(lineKey, next)}
            />
          )}
        </>
      }
      asideSlot={
        available ? (
          <Button
            href={routes.checkout(lineKey)}
            variant="outline"
            className="h-9 w-full px-4 text-sm sm:w-auto"
          >
            Купить
          </Button>
        ) : (
          <Button
            variant="outline"
            onClick={() => onShowSimilar(product)}
            className="h-9 w-full px-4 text-sm sm:w-auto"
          >
            Похожие
          </Button>
        )
      }
    />
  );
}
