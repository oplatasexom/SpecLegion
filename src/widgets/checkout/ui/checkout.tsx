"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { useCart } from "@/features/cart/model/cart-store";
import { cartTotals, useCartProducts } from "@/features/cart/model/use-cart-products";
import type { CartEntry } from "@/features/cart/model/use-cart-products";
import {
  validateCheckout,
  type CheckoutErrors,
  type CheckoutValues,
} from "@/features/checkout/model/checkout-schema";
import { usePickupPoint } from "@/features/checkout/model/pickup-point-store";
import MapPinIcon from "@/shared/assets/icons/actions/map-pin.svg";
import CourierIcon from "@/shared/assets/icons/delivery/courier.svg";
import PickupIcon from "@/shared/assets/icons/delivery/pickup.svg";
import EmptyCartIcon from "@/shared/assets/icons/empty/empty-cart.svg";
import { catalogApi } from "@/shared/api/catalog-client";
import type {
  DeliveryMethod,
  DeliveryService,
  DeliveryServiceCode,
  PaymentMethod,
  PickupPoint,
  Profile,
} from "@/shared/api/types";
import { deliveryFor } from "@/shared/lib/delivery";
import { routes } from "@/shared/config/routes";
import { formatPhoneInput, fromE164, phoneDigits, toE164 } from "@/shared/lib/phone";
import { Container } from "@/shared/ui/container";
import { EmptyState } from "@/shared/ui/empty-state";
import { Field } from "@/shared/ui/field";
import { Radio } from "@/shared/ui/radio";

import { CheckoutSummary } from "./checkout-summary";

const PickupMap = dynamic(
  () => import("@/features/checkout/ui/pickup-map").then((m) => m.PickupMap),
  { ssr: false },
);

export function Checkout({
  pickupPoints,
  deliveryServices,
  deliveryMethods,
  paymentMethods,
  profile,
  onlyProductId,
}: {
  pickupPoints: PickupPoint[];
  deliveryServices: DeliveryService[];
  deliveryMethods: DeliveryMethod[];
  paymentMethods: PaymentMethod[];
  profile: Profile;
  onlyProductId?: number | string;
}) {
  const router = useRouter();
  const contents = useCartProducts();
  const hydrated = useCart((state) => state.hydrated);
  const removeMany = useCart((state) => state.removeMany);

  const storedPointId = usePickupPoint((state) =>
    state.hydrated ? state.pointId : null,
  );
  const choosePoint = usePickupPoint((state) => state.choose);

  const [values, setValues] = useState<CheckoutValues>(() => ({
    delivery: "pickup",
    pickupPointId: null,
    address: "",
    payment: "card",
    firstName: profile.firstName,
    lastName: profile.lastName,
    phone: fromE164(profile.phoneHref),
    comment: "",
  }));

  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [mapOpen, setMapOpen] = useState(false);

  const pickupPointId =
    values.pickupPointId ??
    storedPointId ??
    pickupPoints.find((point) => point.default)?.id ??
    pickupPoints[0]?.id ??
    null;

  const activeService: DeliveryServiceCode =
    pickupPoints.find((point) => point.id === pickupPointId)?.service ??
    deliveryServices[0]?.code ??
    "own";

  const servicePoints = pickupPoints.filter((point) => point.service === activeService);

  const entries = useMemo(
    () => orderEntries(contents.available, onlyProductId),
    [contents.available, onlyProductId],
  );
  const totals = useMemo(() => cartTotals(entries), [entries]);

  const delivery =
    deliveryMethods.find((method) => method.code === values.delivery) ??
    deliveryMethods[0];
  const point = pickupPoints.find((item) => item.id === pickupPointId) ?? null;

  const postpaidAllowed =
    entries.length > 0 && entries.every((entry) => entry.product.postpaid);

  const etaDays =
    values.delivery === "pickup" ? (point?.etaDays ?? 1) : (delivery?.etaDays ?? 2);

  function update(patch: Partial<CheckoutValues>) {
    setValues((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch)) delete next[key as keyof CheckoutValues];
      return next;
    });
    setFailure(null);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    const draft: CheckoutValues = { ...values, pickupPointId };
    const found = validateCheckout(draft);

    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setSubmitting(true);
    setFailure(null);

    try {
      const { data, error } = await catalogApi.POST("/orders", {
        body: {
          items: entries.map((entry) => ({
            productId: entry.product.id,
            variantId: entry.product.variantId,
            quantity: entry.quantity,
          })),
          delivery: draft.delivery,
          pickupPointId: draft.delivery === "pickup" ? pickupPointId : null,
          address: draft.delivery === "courier" ? draft.address.trim() : null,
          payment: draft.payment,
          recipient: {
            firstName: draft.firstName.trim(),
            lastName: draft.lastName.trim(),
            phone: toE164(draft.phone),
          },
          comment: draft.comment.trim() || null,
        },
      });

      if (error || !data) {
        setSubmitting(false);
        setFailure(
          (error as { message?: string } | undefined)?.message ??
            "Не удалось оформить заказ. Попробуйте ещё раз.",
        );
        return;
      }

      if (draft.delivery === "pickup" && pickupPointId) choosePoint(pickupPointId);
      removeMany(entries.map((entry) => entry.key));
      router.push(routes.order(data.id));
    } catch {
      setFailure(
        "Связь прервалась. Проверьте заказы в личном кабинете перед повторной отправкой.",
      );
      setSubmitting(false);
    }
  }

  if (!hydrated || contents.isLoading) {
    return (
      <Container className="py-10">
        <Heading />
        <p className="mt-8 text-sm text-ink-muted">Загружаем заказ…</p>
      </Container>
    );
  }

  if (contents.isError)
    return (
      <Container className="py-10">
        <Heading />
        <p role="alert" className="mt-8">
          Не удалось загрузить товары корзины. Проверьте соединение.
        </p>
        <button
          type="button"
          className="mt-4 font-medium text-brand-500 hover:underline"
          onClick={contents.retry}
        >
          Попробовать ещё раз
        </button>
      </Container>
    );

  if (entries.length === 0) {
    return (
      <Container className="py-10">
        <Heading />
        <EmptyState
          className="mt-8"
          icon={EmptyCartIcon}
          title="Оформлять пока нечего"
          description="Вернитесь в корзину и отметьте товары, которые хотите купить."
          action={{ label: "В корзину", href: routes.cart() }}
        />
      </Container>
    );
  }

  return (
    <Container className="py-6 lg:py-10">
      <Heading />

      <form
        onSubmit={submit}
        noValidate
        className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8"
      >
        <div className="min-w-0 flex-1 space-y-4">
          <Section title="Способ получения" step={1}>
            <div className="grid gap-3 sm:grid-cols-2">
              {deliveryMethods.map((method) => (
                <MethodCard
                  key={method.code}
                  name="delivery"
                  checked={values.delivery === method.code}
                  onChange={() => update({ delivery: method.code })}
                  icon={method.code === "pickup" ? PickupIcon : CourierIcon}
                  title={method.title}
                  note={method.note}
                />
              ))}
            </div>
          </Section>

          {values.delivery === "pickup" ? (
            <Section title="Пункт выдачи" step={2}>
              <div className="mb-4 flex flex-wrap gap-2">
                {deliveryServices.map((service) => {
                  const count = pickupPoints.filter(
                    (point) => point.service === service.code,
                  ).length;
                  if (count === 0) return null;

                  const active = service.code === activeService;

                  return (
                    <button
                      key={service.code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        const first = pickupPoints.find(
                          (point) => point.service === service.code,
                        );
                        if (first) update({ pickupPointId: first.id });
                      }}
                      className={`rounded-chip border px-3 py-2 text-sm transition-colors ${
                        active
                          ? "border-brand-500 bg-brand-50 text-brand-900"
                          : "border-line text-ink-muted hover:border-brand-500 hover:text-brand-900"
                      }`}
                    >
                      {service.title}
                      <span className="ml-1.5 text-xs text-ink-muted">{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-xs text-ink-muted">
                  {deliveryServices.find((item) => item.code === activeService)?.note}
                </p>
                <button
                  type="button"
                  onClick={() => setMapOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand-500 hover:underline"
                >
                  <MapPinIcon className="size-4" aria-hidden />
                  На карте
                </button>
              </div>

              <ul className="space-y-2">
                {servicePoints.map((item) => (
                  <li key={item.id}>
                    <label
                      className={`flex cursor-pointer gap-3 rounded-btn border p-3.5 transition-colors ${
                        pickupPointId === item.id
                          ? "border-brand-500 bg-brand-50/50"
                          : "border-line hover:border-brand-500"
                      }`}
                    >
                      <input
                        type="radio"
                        name="pickup-point"
                        className="sr-only"
                        checked={pickupPointId === item.id}
                        onChange={() => update({ pickupPointId: item.id })}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-brand-900">
                          {item.address}
                        </p>
                        {item.landmark && (
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {item.landmark}
                          </p>
                        )}
                        <p className="mt-1 text-xs text-ink-muted">
                          {item.workingHours}
                        </p>
                      </div>
                    </label>
                  </li>
                ))}
              </ul>
              {errors.pickupPointId && (
                <p className="mt-2 text-xs text-accent-500">{errors.pickupPointId}</p>
              )}

              {mapOpen && (
                <PickupMap
                  open
                  points={pickupPoints}
                  selectedId={pickupPointId}
                  onSelect={(id) => {
                    update({ pickupPointId: id });
                    setMapOpen(false);
                  }}
                  onClose={() => setMapOpen(false)}
                />
              )}
            </Section>
          ) : (
            <Section title="Адрес доставки" step={2}>
              <Field
                label="Улица, дом, квартира или офис"
                value={values.address}
                onChange={(event) => update({ address: event.target.value })}
                error={errors.address}
                placeholder="г. Ростов-на-Дону, ул. Текучева 139, оф. 412"
                autoComplete="street-address"
              />
            </Section>
          )}

          <Section title="Получатель" step={3}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Имя"
                value={values.firstName}
                onChange={(event) => update({ firstName: event.target.value })}
                error={errors.firstName}
                autoComplete="given-name"
              />
              <Field
                label="Фамилия"
                value={values.lastName}
                onChange={(event) => update({ lastName: event.target.value })}
                error={errors.lastName}
                autoComplete="family-name"
              />
              <Field
                label="Телефон"
                type="tel"
                inputMode="tel"
                value={formatPhoneInput(values.phone)}
                onChange={(event) => update({ phone: phoneDigits(event.target.value) })}
                error={errors.phone}
                placeholder="+7 (___) ___-__-__"
                autoComplete="tel"
              />
              <Field
                label="Комментарий к заказу"
                value={values.comment}
                onChange={(event) => update({ comment: event.target.value })}
                placeholder="Необязательно"
              />
            </div>
          </Section>

          <Section title="Оплата" step={4}>
            <ul>
              {paymentMethods.map((method) => {
                const blocked = method.requiresPostpaid && !postpaidAllowed;

                return (
                  <li key={method.code}>
                    <Radio
                      name="payment"
                      value={method.code}
                      checked={values.payment === method.code}
                      disabled={blocked}
                      onChange={() => update({ payment: method.code })}
                      className="py-2.5"
                      label={
                        <span className="flex flex-col">
                          <span className="text-sm text-brand-900">{method.title}</span>
                          <span className="text-xs text-ink-muted">
                            {blocked
                              ? "Недоступна: в заказе есть товар без постоплаты"
                              : method.note}
                          </span>
                        </span>
                      }
                    />
                  </li>
                );
              })}
            </ul>
          </Section>
        </div>

        <aside className="lg:sticky lg:top-6 lg:w-96 lg:shrink-0">
          <CheckoutSummary
            entries={entries}
            totals={totals}
            delivery={delivery && deliveryFor(delivery, totals.amount)}
            etaDays={etaDays}
            pickup={values.delivery === "pickup"}
            submitting={submitting}
            failure={failure}
          />
        </aside>
      </form>
    </Container>
  );
}

function orderEntries(
  available: CartEntry[],
  onlyProductId?: number | string,
): CartEntry[] {
  if (onlyProductId == null) {
    return available.filter((entry) => entry.selected);
  }

  return available.filter((entry) => entry.key === onlyProductId);
}

function Heading() {
  return (
    <h1 className="font-display text-3xl text-brand-900 lg:text-section">
      Оформление заказа
    </h1>
  );
}

function Section({
  title,
  step,
  children,
}: {
  title: string;
  step: number;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-card border border-line bg-surface p-4 sm:p-5">
      <h2 className="mb-4 flex items-center gap-2.5 font-display text-lg text-brand-900">
        <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-500">
          {step}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function MethodCard({
  name,
  checked,
  onChange,
  icon: Icon,
  title,
  note,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  note: string;
}) {
  return (
    <label
      className={`flex cursor-pointer gap-3 rounded-btn border p-3.5 transition-colors ${
        checked
          ? "border-brand-500 bg-brand-50/50"
          : "border-line hover:border-brand-500"
      }`}
    >
      <input
        type="radio"
        name={name}
        className="sr-only"
        checked={checked}
        onChange={onChange}
      />
      <Icon className="size-6 shrink-0 text-brand-500" aria-hidden />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-brand-900">{title}</span>
        <span className="mt-0.5 block text-xs text-ink-muted">{note}</span>
      </span>
    </label>
  );
}
