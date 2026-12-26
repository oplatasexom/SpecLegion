"use client";

import type { CartTotals } from "@/features/cart/model/use-cart-products";
import { routes } from "@/shared/config/routes";
import { formatPrice, formatProductCount, formatWeight } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";

export function CartSummary({ totals }: { totals: CartTotals }) {
  const money = (amount: number) =>
    formatPrice({ amount, currency: "RUB", from: totals.from });

  const discount = totals.oldAmount - totals.amount;
  const empty = totals.positions === 0;

  return (
    <div className="rounded-card border border-line bg-surface p-5">
      <h2 className="font-display text-xl text-brand-900">Ваш заказ</h2>

      <dl className="mt-4 space-y-2.5 text-sm">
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
      </dl>

      <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
        <span className="text-sm text-ink-muted">Итого</span>
        <span className="font-sans text-2xl font-bold text-brand-900">
          {money(totals.amount)}
        </span>
      </div>

      {empty ? (
        <Button size="lg" disabled className="mt-5 w-full">
          Перейти к оформлению
        </Button>
      ) : (
        <Button href={routes.checkout()} size="lg" className="mt-5 w-full">
          Перейти к оформлению
        </Button>
      )}

      {empty && (
        <p className="mt-2 text-center text-xs text-ink-muted">
          Отметьте товары, которые хотите купить
        </p>
      )}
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
