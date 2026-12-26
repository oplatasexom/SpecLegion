"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo, useState } from "react";

import { useCart } from "@/features/cart/model/cart-store";
import {
  cartTotals,
  selectedEntries,
  useCartProducts,
} from "@/features/cart/model/use-cart-products";
import type { CartEntry } from "@/features/cart/model/use-cart-products";
import { CartItem } from "@/features/cart/ui/cart-item";
import { usePickupPoint } from "@/features/checkout/model/pickup-point-store";
import { CollectionToggle } from "@/features/collections/ui/collection-toggle";
import MapPinIcon from "@/shared/assets/icons/actions/map-pin.svg";
import EmptyCartIcon from "@/shared/assets/icons/empty/empty-cart.svg";
import type { PickupPoint, ProductSummary } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatProductCount } from "@/shared/lib/format";
import { Checkbox } from "@/shared/ui/checkbox";
import { Container } from "@/shared/ui/container";
import { EmptyState } from "@/shared/ui/empty-state";

import { CartBar } from "./cart-bar";
import { CartSummary } from "./cart-summary";

const SimilarModal = dynamic(
  () => import("@/features/cart/ui/similar-modal").then((m) => m.SimilarModal),
  { ssr: false },
);

export function Cart({ pickupPoints }: { pickupPoints: PickupPoint[] }) {
  const contents = useCartProducts();
  const hydrated = useCart((state) => state.hydrated);
  const setSelected = useCart((state) => state.setSelected);
  const removeMany = useCart((state) => state.removeMany);

  const [similar, setSimilar] = useState<ProductSummary | null>(null);

  const { available, unavailable } = contents;
  const selected = selectedEntries(contents);
  const totals = useMemo(() => cartTotals(selected), [selected]);

  const allSelected = available.length > 0 && selected.length === available.length;
  const someSelected = selected.length > 0 && !allSelected;

  const point = usePickupPointChoice(pickupPoints);

  if (!hydrated || contents.isLoading) {
    return (
      <Container className="py-10">
        <CartHeading />
        <p className="mt-8 text-sm text-ink-muted">Загружаем корзину…</p>
      </Container>
    );
  }

  if (contents.isError) {
    return (
      <Container className="py-10">
        <CartHeading />
        <div className="mt-8 rounded-card border border-line bg-surface p-8 text-center">
          <p className="text-sm text-ink-muted">
            Не удалось загрузить товары корзины. Проверьте соединение.
          </p>
          <button
            type="button"
            onClick={contents.retry}
            className="mt-4 text-sm font-medium text-brand-500 hover:underline"
          >
            Попробовать ещё раз
          </button>
        </div>
      </Container>
    );
  }

  if (available.length === 0 && unavailable.length === 0) {
    return (
      <Container className="py-10">
        <CartHeading />
        <EmptyState
          className="mt-8"
          icon={EmptyCartIcon}
          title="В корзине пока пусто"
          description="Загляните в каталог — спецодежда, обувь и средства защиты со склада в Ростове-на-Дону."
          action={{ label: "Перейти в каталог", href: routes.catalog() }}
        />
      </Container>
    );
  }

  return (
    <Container className="py-6 lg:py-10">
      <CartHeading count={available.length + unavailable.length} />

      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1 space-y-4">
          {point && <PickupPointBar point={point} />}

          {available.length > 0 && (
            <section className="rounded-card border border-line bg-surface px-4 sm:px-5">
              <div className="flex items-center justify-between gap-4 border-b border-line py-4">
                <Checkbox
                  label="Выбрать все"
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={(event) =>
                    setSelected(
                      available.map((entry) => entry.key),
                      event.target.checked,
                    )
                  }
                  className="py-0 font-medium"
                />

                {selected.length > 0 && (
                  <button
                    type="button"
                    onClick={() => removeMany(selected.map((e) => e.key))}
                    className="shrink-0 text-sm text-ink-muted transition-colors hover:text-accent-500"
                  >
                    Удалить выбранные
                  </button>
                )}
              </div>

              <ItemList entries={available} onShowSimilar={setSimilar} />
            </section>
          )}

          {unavailable.length > 0 && (
            <section className="rounded-card border border-line bg-surface px-4 sm:px-5">
              <div className="border-b border-line py-4">
                <h2 className="font-display text-lg text-brand-900">Нет в наличии</h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Эти товары закончились на складе. Посмотрите замену или дождитесь
                  поступления — из корзины они не пропадут.
                </p>
              </div>

              <ItemList entries={unavailable} onShowSimilar={setSimilar} />
            </section>
          )}
        </div>

        <aside className="pb-20 lg:sticky lg:top-6 lg:w-80 lg:shrink-0 lg:pb-0">
          <CartSummary totals={totals} />
        </aside>
      </div>

      <CartBar totals={totals} />

      {similar && <SimilarModal product={similar} onClose={() => setSimilar(null)} />}
    </Container>
  );
}

function CartHeading({ count }: { count?: number } = {}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <h1 className="font-display text-3xl text-brand-900 lg:text-section">Корзина</h1>
      {count != null && (
        <span className="text-sm text-ink-muted">{formatProductCount(count)}</span>
      )}
    </div>
  );
}

function ItemList({
  entries,
  onShowSimilar,
}: {
  entries: CartEntry[];
  onShowSimilar: (product: ProductSummary) => void;
}) {
  return (
    <ul className="divide-y divide-line">
      {entries.map(({ key, max, product, quantity, selected }) => (
        <li key={key}>
          <CartItem
            lineKey={key}
            max={max}
            product={product}
            quantity={quantity}
            selected={selected}
            onShowSimilar={onShowSimilar}
            favoriteSlot={
              <CollectionToggle
                kind="favorites"
                productId={product.id}
                variant="line"
              />
            }
          />
        </li>
      ))}
    </ul>
  );
}

function usePickupPointChoice(points: PickupPoint[]): PickupPoint | null {
  const pointId = usePickupPoint((state) => (state.hydrated ? state.pointId : null));

  return useMemo(() => {
    if (points.length === 0) return null;
    return (
      points.find((point) => point.id === pointId) ??
      points.find((point) => point.default) ??
      points[0]!
    );
  }, [points, pointId]);
}

function PickupPointBar({ point }: { point: PickupPoint }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-card border border-line bg-surface px-4 py-3.5 sm:px-5">
      <MapPinIcon className="size-5 shrink-0 text-brand-500" aria-hidden />

      <div className="min-w-0 flex-1">
        <p className="text-xs text-ink-muted">Пункт выдачи</p>
        <p className="truncate text-sm text-brand-900">{point.address}</p>
      </div>

      <Link
        href={routes.checkout()}
        className="shrink-0 text-sm font-medium text-brand-500 hover:underline"
      >
        Изменить
      </Link>
    </div>
  );
}
