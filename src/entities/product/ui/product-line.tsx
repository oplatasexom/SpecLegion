import Image from "next/image";
import Link from "next/link";

import type { ProductSummary } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { formatPrice } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";

import { lineBadges } from "../model/line-badges";

export function ProductLine({
  product,
  quantity = 1,
  selectSlot,
  actionsSlot,
  asideSlot,
  unavailable = false,
  className,
}: {
  product: ProductSummary;
  quantity?: number;
  selectSlot?: React.ReactNode;
  actionsSlot?: React.ReactNode;
  asideSlot?: React.ReactNode;
  unavailable?: boolean;
  className?: string;
}) {
  const href = routes.product(product.slug, product.variantId);
  const badges = lineBadges(product);

  const total = {
    ...product.price,
    amount: product.price.amount * quantity,
  };
  const oldTotal =
    product.oldPrice == null
      ? null
      : { ...product.oldPrice, amount: product.oldPrice.amount * quantity };

  return (
    <article
      className={cn("flex gap-3 py-5 sm:gap-4", unavailable && "opacity-60", className)}
    >
      {selectSlot && <div className="shrink-0 pt-1">{selectSlot}</div>}

      <Link
        href={href}
        className="relative size-20 shrink-0 overflow-hidden rounded-chip bg-canvas sm:size-24"
      >
        <Image
          src={product.images[0]!}
          alt={product.title}
          fill
          sizes="96px"
          className="object-contain p-1"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:gap-4">
        <div className="min-w-0 flex-1">
          {badges.length > 0 && (
            <div className="mb-1.5 flex flex-wrap gap-1">
              {badges.map((badge) => (
                <Badge
                  key={badge.kind}
                  kind={badge.kind}
                  className="h-5 px-1.5 text-[10px]"
                >
                  {badge.label}
                </Badge>
              ))}
            </div>
          )}

          <h3 className="line-clamp-2 text-sm text-brand-900">
            <Link href={href} className="transition-colors hover:text-brand-500">
              {product.title}
            </Link>
          </h3>

          <p className="mt-1 text-xs text-ink-muted">
            Арт. {product.article}
            {product.stockLabel && ` · ${product.stockLabel}`}
          </p>

          {product.variantLabel && (
            <p className="text-xs text-brand-900">{product.variantLabel}</p>
          )}

          {actionsSlot && (
            <div className="mt-3 flex flex-wrap items-center gap-2">{actionsSlot}</div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-start gap-2 sm:w-40 sm:items-end sm:text-right">
          <p className="flex flex-wrap items-baseline gap-x-1.5 sm:justify-end">
            <span className="text-base font-bold whitespace-nowrap text-brand-900">
              {formatPrice(total)}
            </span>
            {oldTotal && (
              <span className="text-xs whitespace-nowrap text-ink-muted line-through">
                {formatPrice(oldTotal)}
              </span>
            )}
          </p>

          {quantity > 1 && (
            <p className="text-xs text-ink-muted">
              {quantity} × {formatPrice(product.price)}
            </p>
          )}

          {asideSlot}
        </div>
      </div>
    </article>
  );
}
