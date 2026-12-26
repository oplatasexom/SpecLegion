"use client";

import Image from "next/image";

import type { CartEntry, CartTotals } from "@/features/cart/model/use-cart-products";
import ClockIcon from "@/shared/assets/icons/actions/clock.svg";
import type { DeliveryMethod } from "@/shared/api/types";
import { etaLabel } from "@/shared/lib/eta";
import { formatPrice, formatProductCount, formatWeight } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";

export function CheckoutSummary({
  entries,
  totals,
  delivery,
  etaDays,
  pickup,
  submitting,
  failure,
}: {
  entries: CartEntry[];
  totals: CartTotals;
  delivery?: DeliveryMethod;
  etaDays: number;
  pickup: boolean;
  submitting: boolean;
  failure: string | null;
}) {
  const money = (amount: number) =>
    formatPrice({ amount, currency: "RUB", from: totals.from });

  const shipping = delivery?.price.amount ?? 0;
  const discount = totals.oldAmount - totals.amount;

  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h2 className="font-display text-xl text-brand-900">Ваш заказ</h2>

      <ul className="mt-4 space-y-3">
        {entries.map(({ key, product, quantity }) => (
          <li key={key} className="flex items-center gap-3">
            <div className="relative size-12 shrink-0 overflow-hidden rounded-chip bg-canvas">
              <Image
                src={product.images[0]!}
                alt=""
                fill
                sizes="48px"
                className="object-contain p-1"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-xs text-brand-900">{product.title}</p>
              {product.variantLabel && (
                <p className="text-xs text-ink-muted">{product.variantLabel}</p>
              )}
              <p className="mt-0.5 text-xs text-ink-muted">
                {quantity} × {formatPrice(product.price)}
              </p>
            </div>

            <span className="shrink-0 text-sm font-medium whitespace-nowrap text-brand-900">
              {formatPrice({
                ...product.price,
                amount: product.price.amount * quantity,
              })}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-start gap-2.5 rounded-btn bg-canvas p-3">
        <ClockIcon className="size-5 shrink-0 text-brand-500" aria-hidden />
        <div>
          <p className="text-sm text-brand-900">{etaLabel(etaDays, pickup)}</p>
          {delivery && (
            <p className="mt-0.5 text-xs text-ink-muted">
              {delivery.title} ·{" "}
              {shipping === 0 ? "бесплатно" : formatPrice(delivery.price)}
            </p>
          )}
        </div>
      </div>

      <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm">
        <Row label="Товары" value={formatProductCount(totals.count)} />

        {totals.weight != null && (
          <Row label="Общий вес" value={formatWeight(totals.weight)} />
        )}

        {discount > 0 && (
          <Row
            label="Скидка"
            value={`−${money(discount)}`}
            valueClassName="text-accent-500"
          />
        )}

        <Row
          label="Доставка"
          value={shipping === 0 ? "бесплатно" : formatPrice(delivery!.price)}
        />
      </dl>

      <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
        <span className="text-sm text-ink-muted">К оплате</span>
        <span className="font-sans text-2xl font-bold text-brand-900">
          {money(totals.amount + shipping)}
        </span>
      </div>

      {failure && (
        <p role="alert" className="mt-3 text-sm text-accent-500">
          {failure}
        </p>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="mt-5 w-full">
        {submitting ? "Оформляем…" : "Оплатить"}
      </Button>

      <p className="mt-2 text-center text-xs text-ink-muted">
        Нажимая «Оплатить», вы соглашаетесь с условиями оферты
      </p>
    </div>
  );
}

function Row({
  label,
  value,
  valueClassName,
}: {
  label: string;
  value: string;
  valueClassName?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="text-ink-muted">{label}</dt>
      <dd className={valueClassName ?? "font-medium text-brand-900"}>{value}</dd>
    </div>
  );
}
