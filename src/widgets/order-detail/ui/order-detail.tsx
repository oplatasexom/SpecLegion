import { OrderStatusBadge } from "@/entities/order/ui/order-status-badge";
import { OrderTracking } from "@/entities/order/ui/order-tracking";
import { ProductLine } from "@/entities/product/ui/product-line";
import { CopyButton } from "@/features/copy-text/ui/copy-button";
import ClockIcon from "@/shared/assets/icons/actions/clock.svg";
import MapPinIcon from "@/shared/assets/icons/actions/map-pin.svg";
import type { Order } from "@/shared/api/types";
import {
  formatDate,
  formatPhone,
  formatPrice,
  formatProductCount,
  formatWeight,
} from "@/shared/lib/format";
import { lineKey } from "@/shared/lib/product-variant";
import { Container } from "@/shared/ui/container";

export function OrderDetail({ order }: { order: Order }) {
  const pickup = order.delivery.code === "pickup";

  return (
    <Container className="py-6 lg:py-10">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="font-display text-3xl text-brand-900 lg:text-section">
          Заказ № {order.number}
        </h1>
        <OrderStatusBadge status={order.status} label={order.statusLabel} />
      </div>

      <p className="mt-2 text-sm text-ink-muted">
        от {formatDate(order.createdAt)}
        {order.etaLabel && <span className="text-brand-500"> · {order.etaLabel}</span>}
      </p>

      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
        <div className="min-w-0 flex-1 space-y-4">
          <section className="rounded-card border border-line bg-surface p-4 sm:p-5">
            <h2 className="mb-4 font-display text-lg text-brand-900">Отслеживание</h2>

            {order.tracking.trackNumber && (
              <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-btn bg-canvas px-3.5 py-3">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">
                    Трек-номер
                    {order.tracking.carrier && ` · ${order.tracking.carrier}`}
                  </p>
                  <p className="font-medium text-brand-900 tabular-nums">
                    {order.tracking.trackNumber}
                  </p>
                </div>

                <CopyButton
                  value={order.tracking.trackNumber}
                  label="Скопировать трек-номер"
                  className="ml-auto"
                />
              </div>
            )}

            <OrderTracking tracking={order.tracking} />
          </section>

          <section className="rounded-card border border-line bg-surface px-4 sm:px-5">
            <h2 className="border-b border-line py-4 font-display text-lg text-brand-900">
              Состав заказа
            </h2>

            <ul className="divide-y divide-line">
              {order.items.map((item) => (
                <li key={lineKey(item.id, item.variantId)}>
                  <ProductLine product={item} quantity={item.quantity} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-4 lg:w-80 lg:shrink-0">
          <section className="rounded-card border border-line bg-surface p-5">
            <h2 className="font-display text-lg text-brand-900">Получение</h2>

            <div className="mt-4 flex gap-2.5">
              <MapPinIcon className="size-5 shrink-0 text-brand-500" aria-hidden />
              <div className="min-w-0 text-sm">
                <p className="text-brand-900">{order.delivery.title}</p>

                {pickup && order.pickupPoint ? (
                  <>
                    <p className="mt-0.5 text-ink-muted">{order.pickupPoint.address}</p>
                    <p className="mt-1 text-xs text-ink-muted">
                      {order.pickupPoint.workingHours}
                    </p>
                  </>
                ) : (
                  <p className="mt-0.5 text-ink-muted">{order.address}</p>
                )}
              </div>
            </div>

            {order.etaLabel && (
              <div className="mt-3 flex gap-2.5">
                <ClockIcon className="size-5 shrink-0 text-brand-500" aria-hidden />
                <p className="text-sm text-brand-900">{order.etaLabel}</p>
              </div>
            )}

            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <Row label="Получатель">
                {order.recipient.firstName} {order.recipient.lastName}
              </Row>
              <Row label="Телефон">{formatPhone(order.recipient.phone)}</Row>
              <Row label="Оплата">
                {order.payment.title}
                {!order.paid && (
                  <span className="block text-xs text-accent-600">
                    ждёт оплаты при получении
                  </span>
                )}
              </Row>
            </dl>
          </section>

          <section className="rounded-card border border-line bg-surface p-5">
            <h2 className="font-display text-lg text-brand-900">Итог</h2>

            <dl className="mt-4 space-y-2.5 text-sm">
              <Row label="Товары">{formatProductCount(order.totalCount)}</Row>
              {order.totalWeight != null && (
                <Row label="Общий вес">{formatWeight(order.totalWeight)}</Row>
              )}
              <Row label="Доставка">
                {order.delivery.price.amount === 0
                  ? "бесплатно"
                  : formatPrice(order.delivery.price)}
              </Row>
            </dl>

            <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-sm text-ink-muted">Всего</span>
              <span className="font-sans text-2xl font-bold text-brand-900">
                {formatPrice(order.totalAmount)}
              </span>
            </div>
          </section>
        </aside>
      </div>
    </Container>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="shrink-0 text-ink-muted">{label}</dt>
      <dd className="text-right text-brand-900">{children}</dd>
    </div>
  );
}
