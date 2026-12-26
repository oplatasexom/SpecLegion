import { CertificationBadges } from "@/entities/product/ui/certification-badges";
import { DeliveryList } from "@/entities/product/ui/delivery-list";
import { ProductPrice } from "@/entities/product/ui/product-price";
import { CartControls } from "@/features/cart/ui/cart-controls";
import { CallModal } from "@/features/call-modal/ui/call-modal";
import { CollectionToggle } from "@/features/collections/ui/collection-toggle";
import { VariantPicker } from "@/features/product-variants/ui/variant-picker";
import type { Contacts, ProductDetail } from "@/shared/api/types";
import { formatReviewCount } from "@/shared/lib/format";
import { selectVariants, variantIdOf } from "@/shared/lib/product-variant";
import { Badge } from "@/shared/ui/badge";
import { Container } from "@/shared/ui/container";
import { Rating } from "@/shared/ui/rating";

import { ProductMedia } from "./product-media";

const SHORT_SPECS = 6;

export function ProductSummary({
  product,
  contacts,
}: {
  product: ProductDetail;
  contacts: Contacts;
}) {
  const { price, oldPrice } = product;

  const detailed = product.specs.filter((group) => group.title !== "Основные");
  const shortSpecs = (detailed.length > 0 ? detailed : product.specs)
    .flatMap((group) => group.items)
    .slice(0, SHORT_SPECS);

  return (
    <section className="pb-8 lg:pb-12">
      <Container>
        <div className="flex flex-wrap items-center gap-2">
          {product.badges.map((badge) => (
            <Badge key={badge.kind} kind={badge.kind}>
              {badge.label}
            </Badge>
          ))}
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-2xl text-brand-900 uppercase sm:text-3xl lg:text-[2.5rem] lg:leading-tight">
          {product.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
          <Rating value={product.rating.value} count={product.rating.count} />
          <a href="#reviews" className="transition-colors hover:text-brand-500">
            {formatReviewCount(product.rating.count)}
          </a>
          <span>Арт. {product.article}</span>
          <span>{product.brand.title}</span>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,540px)_minmax(0,1fr)_340px]">
          <ProductMedia images={product.images} title={product.title} />

          <div className="order-3 min-w-0 lg:col-span-2 xl:order-2 xl:col-span-1">
            <VariantPicker groups={product.variants} />

            {shortSpecs.length > 0 && (
              <div className={product.variants.length > 0 ? "mt-8" : undefined}>
                <h2 className="text-base font-semibold text-brand-900">
                  Коротко о товаре
                </h2>

                <dl className="mt-3 space-y-2 text-sm">
                  {shortSpecs.map((item) => (
                    <div key={item.label} className="flex items-baseline gap-2">
                      <dt className="shrink-0 text-ink-muted">{item.label}</dt>
                      <span
                        aria-hidden
                        className="mb-1 min-w-6 grow border-b border-dotted border-line"
                      />
                      <dd className="shrink-0 text-right text-brand-900">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href="#specs"
                  className="mt-3 inline-block text-sm font-medium text-brand-500 transition-colors hover:text-brand-900"
                >
                  Все характеристики
                </a>
              </div>
            )}

            {product.certifications.length > 0 && (
              <div className="mt-8">
                <h2 className="text-base font-semibold text-brand-900">
                  Защитные свойства
                </h2>
                <CertificationBadges
                  items={product.certifications}
                  className="mt-3 flex flex-wrap gap-3"
                />
              </div>
            )}
          </div>

          <div className="order-2 xl:order-3">
            <div className="rounded-card border border-line bg-surface p-5 lg:sticky lg:top-[116px]">
              <ProductPrice price={price} oldPrice={oldPrice} size="lg" />

              <p className="mt-3 text-sm">
                {product.inStock ? (
                  <span className="text-success-500">
                    {product.stockLabel ?? "В наличии"}
                    {product.stockLabel == null && product.stockCount != null && (
                      <span className="text-ink-muted"> — {product.stockCount}</span>
                    )}
                  </span>
                ) : (
                  <span className="text-ink-muted">
                    {product.stockLabel ?? "Ожидается поставка"}
                  </span>
                )}
              </p>

              <CartControls
                productId={product.id}
                variantId={product.variantId}
                isDefaultVariant={
                  product.variantId ===
                  variantIdOf(product.variants, selectVariants(product.variants))
                }
                title={product.title}
                inStock={product.inStock}
                stockCount={product.stockCount}
                className="mt-5"
              />

              <div className="mt-3 flex items-center gap-3">
                <CollectionToggle kind="favorites" productId={product.id} />
                <CollectionToggle kind="bookmarks" productId={product.id} />
                <div className="ml-auto">
                  <CallModal contacts={contacts} />
                </div>
              </div>

              <DeliveryList items={product.delivery} className="mt-6" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
