"use client";

import type { CartTotals } from "@/features/cart/model/use-cart-products";
import { routes } from "@/shared/config/routes";
import { formatPrice, formatProductCount } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";

export function CartBar({ totals }: { totals: CartTotals }) {
  const empty = totals.positions === 0;

  return (
    <div className="fixed inset-x-0 bottom-mobile-nav z-30 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur sm:bottom-0 lg:hidden">
      <div className="mx-auto flex max-w-site items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-ink-muted">{formatProductCount(totals.count)}</p>
          <p className="font-sans text-lg font-bold text-brand-900">
            {formatPrice({ amount: totals.amount, currency: "RUB", from: false })}
          </p>
        </div>

        {empty ? (
          <Button disabled className="shrink-0">
            К оформлению
          </Button>
        ) : (
          <Button href={routes.checkout()} className="shrink-0">
            К оформлению
          </Button>
        )}
      </div>
    </div>
  );
}
