import { ProductLine } from "@/entities/product/ui/product-line";
import { BuyAgainButton } from "@/features/cart/ui/buy-again-button";
import { LeaveReview } from "@/features/product-review/ui/leave-review";
import type { Order, UserReview } from "@/shared/api/types";
import { lineKey } from "@/shared/lib/product-variant";
import { formatDate } from "@/shared/lib/format";
import { Rating } from "@/shared/ui/rating";

export function Purchases({
  orders,
  reviews,
}: {
  orders: Order[];
  reviews: UserReview[];
}) {
  const reviewed = new Map(reviews.map((review) => [review.product.id, review]));

  return (
    <div className="space-y-6">
      {orders.map((order) => (
        <section
          key={order.id}
          className="rounded-card border border-line bg-surface px-4 sm:px-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-4">
            <h2 className="font-display text-lg text-brand-900">
              Заказ № {order.number}
            </h2>
            <p className="text-xs text-ink-muted">
              получен {formatDate(order.createdAt)}
            </p>
          </div>

          <ul className="divide-y divide-line">
            {order.items.map((item) => {
              const review = reviewed.get(item.id);

              return (
                <li key={lineKey(item.id, item.variantId)}>
                  <ProductLine
                    product={item}
                    quantity={item.quantity}
                    actionsSlot={
                      <BuyAgainButton
                        productId={item.id}
                        variantId={item.variantId}
                        stockCount={item.stockCount}
                        title={item.title}
                        inStock={item.inStock}
                        className="h-9 px-4 text-sm"
                      />
                    }
                    asideSlot={
                      review ? (
                        <div className="flex flex-col items-start gap-1 sm:items-end">
                          <span className="text-xs text-ink-muted">Ваш отзыв</span>
                          <Rating value={review.rating} />
                        </div>
                      ) : (
                        <LeaveReview
                          slug={item.slug}
                          title={item.title}
                          variant="link"
                        />
                      )
                    }
                  />
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
