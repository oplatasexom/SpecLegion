import Image from "next/image";
import Link from "next/link";

import type { Order } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { lineKey } from "@/shared/lib/product-variant";
import { formatPrice, formatProductCount } from "@/shared/lib/format";

import { OrderStatusBadge } from "./order-status-badge";

export function OrderCard({ order, className }: { order: Order; className?: string }) {
  const preview = order.items.slice(0, 3);
  const rest = order.items.length - preview.length;

  return (
    <article
      className={cn(
        "group relative flex items-center gap-4 rounded-card border border-line bg-surface p-4 transition-colors hover:border-brand-500",
        className,
      )}
    >
      <div className="flex shrink-0 -space-x-3">
        {preview.map((item) => (
          <div
            key={lineKey(item.id, item.variantId)}
            className="relative size-14 overflow-hidden rounded-chip border border-line bg-canvas sm:size-16"
          >
            <Image
              src={item.images[0]!}
              alt=""
              fill
              sizes="64px"
              className="object-contain p-1"
            />
          </div>
        ))}

        {rest > 0 && (
          <div className="relative flex size-14 items-center justify-center rounded-chip border border-line bg-canvas text-xs font-medium text-ink-muted sm:size-16">
            +{rest}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-sm font-medium text-brand-900">
            <Link
              href={routes.order(order.id)}
              className="before:absolute before:inset-0 before:content-['']"
            >
              Заказ № {order.number}
            </Link>
          </h3>
          <OrderStatusBadge status={order.status} label={order.statusLabel} />
        </div>

        <p className="mt-1 line-clamp-1 text-sm text-ink-muted">
          {order.items[0]!.title}
          {order.items.length > 1 && ` и ещё ${order.items.length - 1}`}
        </p>

        <p className="mt-1.5 text-xs text-ink-muted">
          {formatProductCount(order.totalCount)} · {formatPrice(order.totalAmount)}
          {order.etaLabel && (
            <span className="text-brand-500"> · {order.etaLabel}</span>
          )}
        </p>
      </div>
    </article>
  );
}
