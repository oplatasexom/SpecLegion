import Link from "next/link";

import type { ProductSummary } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatPrice } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";
import { Rating } from "@/shared/ui/rating";

import { ProductGallery } from "./product-gallery";

export function ProductCard({
  product,
  favoriteSlot,
  cartSlot,
}: {
  product: ProductSummary;
  favoriteSlot?: React.ReactNode;
  cartSlot?: React.ReactNode;
}) {
  const hasDiscount = product.oldPrice != null;

  return (
    <article className="group relative flex h-full flex-col rounded-card border border-line bg-surface p-3 transition-colors hover:border-brand-500">
      <div className="relative">
        <ProductGallery
          images={product.images}
          alt={product.title}
          href={routes.product(product.slug)}
        />

        <div className="pointer-events-none absolute top-2 left-2 z-20 flex flex-wrap gap-1">
          {product.badges.map((badge) => (
            <Badge key={badge.kind} kind={badge.kind} className="h-5 px-1.5 text-[10px]">
              {badge.label}
            </Badge>
          ))}
        </div>

        {favoriteSlot && (
          <div className="absolute top-2 right-2 z-20 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            {favoriteSlot}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-xs text-ink-muted">Арт. {product.article}</span>
        {product.stockLabel && (
          <Badge kind="stock" className="ml-auto h-5 px-1.5 text-[10px]">
            {product.stockLabel}
          </Badge>
        )}
      </div>

      <Rating value={product.rating.value} count={product.rating.count} className="mt-2" />

      <h3 className="mt-2 line-clamp-3 text-sm text-brand-900">
        <Link
          href={routes.product(product.slug)}
          className="transition-colors hover:text-brand-500"
        >
          {product.title}
        </Link>
      </h3>

      <div className="mt-auto flex items-center gap-2 pt-3">
        <p className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
          <span className="text-base font-bold whitespace-nowrap text-brand-900">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-xs whitespace-nowrap text-ink-muted line-through">
              {formatPrice(product.oldPrice!)}
            </span>
          )}
        </p>

        {cartSlot && <div className="relative z-10 ml-auto">{cartSlot}</div>}
      </div>
    </article>
  );
}
