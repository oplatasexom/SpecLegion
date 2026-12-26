import type {
  Money,
  Order,
  OrderDraft,
  OrderItem,
  OrderStatus,
  OrderTrackingStep,
} from "@/shared/api/types";
import { deliveryFor } from "@/shared/lib/delivery";
import { resolveVariant } from "@/shared/lib/product-variant";
import { variantsOf } from "./variants";
import { etaLabel } from "@/shared/lib/eta";

import { toSummary } from "./catalog-engine";
import { findById } from "./catalog-fixture";
import {
  DELIVERY_METHODS,
  PAYMENT_METHODS,
  findDeliveryMethod,
  findPaymentMethod,
  findPickupPoint,
} from "./checkout";
import { PROFILE } from "./profile";

const DAY = 86_400_000;

const TODAY = (() => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
})();

const STATUS_LABELS: Record<OrderStatus, string> = {
  created: "Оформлен",
  packing: "Собирается",
  "in-transit": "В пути",
  "at-pickup": "Ждёт в пункте выдачи",
  delivered: "Получен",
  cancelled: "Отменён",
};

const FLOW: OrderStatus[] = [
  "created",
  "packing",
  "in-transit",
  "at-pickup",
  "delivered",
];

const STEP_TITLES: Record<OrderStatus, string> = {
  created: "Заказ оформлен",
  packing: "Собираем на складе",
  "in-transit": "Передан в доставку",
  "at-pickup": "Прибыл в пункт выдачи",
  delivered: "Получен",
  cancelled: "Отменён",
};

function etaLabelFor(status: OrderStatus, at: number, pickup: boolean): string | null {
  if (status === "delivered" || status === "cancelled") return null;
  return etaLabel(Math.round((at - TODAY) / DAY), pickup);
}

function buildSteps(
  status: OrderStatus,
  createdAt: number,
  etaAt: number,
  pickup: boolean,
): OrderTrackingStep[] {
  const reached = FLOW.indexOf(status);

  const flow = FLOW.filter((step) => (step === "at-pickup" ? pickup : true));

  return flow.map((step) => {
    const index = FLOW.indexOf(step);
    const done = reached >= index;
    const at = done
      ? createdAt + index * ((etaAt - createdAt) / Math.max(FLOW.length - 1, 1))
      : null;

    return {
      status: step,
      title: STEP_TITLES[step],
      note:
        step === "at-pickup" && done && status === "at-pickup"
          ? "Заказ ждёт 5 дней с момента поступления"
          : null,
      at: at == null ? null : new Date(at).toISOString(),
      done,
    };
  });
}

function lineOf(
  productId: number,
  quantity: number,
  variantId?: string,
): OrderItem | null {
  const product = findById(productId);
  if (!product) return null;
  const summary = resolveVariant(toSummary(product), variantsOf(product), variantId);
  return summary ? { ...summary, quantity } : null;
}

function sumOf(items: OrderItem[]): {
  amount: Money;
  count: number;
  weight: number | null;
} {
  const amount = items.reduce(
    (sum, item) => sum + item.price.amount * item.quantity,
    0,
  );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  const weighed = items.filter((item) => item.weight != null);
  const weight =
    weighed.length === 0 || weighed.length !== items.length
      ? null
      :
        Math.round(
          weighed.reduce((sum, item) => sum + item.weight! * item.quantity, 0) * 1000,
        ) / 1000;

  return { amount: { amount, currency: "RUB", from: false }, count, weight };
}

type OrderDef = {
  id: string;
  number: string;
  daysAgo: number;
  etaInDays: number;
  status: OrderStatus;
  delivery: "pickup" | "courier";
  pickupPointId?: string;
  address?: string;
  payment: "card" | "sbp" | "on-delivery" | "invoice";
  paid?: boolean;
  trackNumber?: string;
  carrier?: string;
  lines: [productId: number, quantity: number][];
};

const DEFS: OrderDef[] = [
  {
    id: "SL-260728-4417",
    number: "4417",
    daysAgo: 3,
    etaInDays: 1,
    status: "in-transit",
    delivery: "courier",
    address: "г. Ростов-на-Дону, ул. Текучева 139, оф. 412",
    payment: "card",
    paid: true,
    trackNumber: "RU418205537",
    carrier: "СДЭК",
    lines: [
      [106, 4],
      [101, 2],
    ],
  },
  {
    id: "SL-260729-4423",
    number: "4423",
    daysAgo: 2,
    etaInDays: 0,
    status: "at-pickup",
    delivery: "pickup",
    pickupPointId: "nagibina",
    payment: "on-delivery",
    paid: false,
    lines: [[108, 1]],
  },
  {
    id: "SL-260730-4431",
    number: "4431",
    daysAgo: 1,
    etaInDays: 3,
    status: "packing",
    delivery: "pickup",
    pickupPointId: "obskiy",
    payment: "invoice",
    paid: true,
    lines: [
      [104, 12],
      [103, 12],
      [111, 6],
    ],
  },
  {
    id: "SL-260712-4288",
    number: "4288",
    daysAgo: 19,
    etaInDays: -14,
    status: "delivered",
    delivery: "pickup",
    pickupPointId: "obskiy",
    payment: "card",
    paid: true,
    lines: [
      [102, 2],
      [107, 3],
      [103, 4],
    ],
  },
  {
    id: "SL-260626-4102",
    number: "4102",
    daysAgo: 35,
    etaInDays: -31,
    status: "delivered",
    delivery: "courier",
    address: "г. Ростов-на-Дону, ул. Текучева 139, оф. 412",
    payment: "sbp",
    paid: true,
    trackNumber: "RU417884120",
    carrier: "СДЭК",
    lines: [[112, 2]],
  },
];

function buildOrder(def: OrderDef): Order {
  const items = def.lines
    .map(([productId, quantity]) => lineOf(productId, quantity))
    .filter((item): item is OrderItem => item != null);

  if (items.length === 0) {
    throw new Error(`Заказ ${def.id} ссылается на товары, которых нет в реестре`);
  }

  const createdAt = TODAY - def.daysAgo * DAY;
  const etaAt = TODAY + def.etaInDays * DAY;
  const pickup = def.delivery === "pickup";
  const totals = sumOf(items);
  const delivery = deliveryFor(findDeliveryMethod(def.delivery), totals.amount.amount);

  return {
    id: def.id,
    number: def.number,
    createdAt: new Date(createdAt).toISOString(),
    status: def.status,
    statusLabel: STATUS_LABELS[def.status],
    items,
    totalCount: totals.count,
    totalAmount: {
      ...totals.amount,
      amount: totals.amount.amount + delivery.price.amount,
    },
    totalWeight: totals.weight,
    delivery,
    pickupPoint: pickup ? findPickupPoint(def.pickupPointId) : null,
    address: def.address ?? null,
    payment: findPaymentMethod(def.payment),
    paid: def.paid ?? true,
    recipient: {
      firstName: PROFILE.firstName,
      lastName: PROFILE.lastName,
      phone: PROFILE.phoneHref,
    },
    etaLabel: etaLabelFor(def.status, etaAt, pickup),
    tracking: {
      trackNumber: def.trackNumber ?? null,
      carrier: def.carrier ?? null,
      steps: buildSteps(def.status, createdAt, etaAt, pickup),
    },
  };
}

const STORE = Symbol.for("speclegion.mock.orders");

type OrderStore = { created: Map<string, Order>; nextNumber: number };

const globalStore = globalThis as unknown as Record<symbol, OrderStore | undefined>;

const store: OrderStore = (globalStore[STORE] ??= {
  created: new Map<string, Order>(),
  nextNumber: 4500,
});

const fixture: Order[] = DEFS.map(buildOrder);

export function allOrders(): Order[] {
  return [...store.created.values(), ...fixture];
}

export function ordersByStatus(filter?: "active" | "completed"): Order[] {
  const orders = allOrders();
  if (!filter) return orders;

  return filter === "completed"
    ? orders.filter((order) => order.status === "delivered")
    : orders.filter(
        (order) => order.status !== "delivered" && order.status !== "cancelled",
      );
}

export function findOrder(id: string): Order | null {
  return store.created.get(id) ?? fixture.find((order) => order.id === id) ?? null;
}

export function createOrder(draft: OrderDraft): Order | { error: string } {
  const items: OrderItem[] = [];
  const quantities = new Map<number, number>();
  for (const { productId, quantity, variantId } of draft.items) {
    const item = lineOf(productId, quantity, variantId);
    if (!item)
      return {
        error: findById(productId)
          ? "Вариант товара недоступен"
          : "В заказе нет товаров из каталога",
      };
    if (!item.inStock) return { error: "В заказе есть товары, которых нет в наличии" };
    const total = (quantities.get(productId) ?? 0) + quantity;
    if (item.stockCount != null && total > item.stockCount) {
      return { error: `«${item.title}»: доступно ${item.stockCount} шт.` };
    }
    quantities.set(productId, total);
    const existing = items.find(
      (row) => row.id === item.id && row.variantId === item.variantId,
    );
    if (existing) existing.quantity += quantity;
    else items.push(item);
  }
  if (!items.length) return { error: "В заказе нет товаров из каталога" };

  const payment = findPaymentMethod(draft.payment);
  if (payment.requiresPostpaid && items.some((item) => !item.postpaid)) {
    return { error: "Оплата при получении недоступна для части товаров заказа" };
  }

  const pickup = draft.delivery === "pickup";
  const point = pickup ? findPickupPoint(draft.pickupPointId) : null;
  if (pickup && !point) return { error: "Выберите доступный пункт выдачи" };

  if (!pickup && (draft.address?.trim().length ?? 0) < 5) {
    return { error: "Для доставки курьером нужен адрес" };
  }

  const totals = sumOf(items);
  const delivery = deliveryFor(
    findDeliveryMethod(draft.delivery),
    totals.amount.amount,
  );
  const etaAt = TODAY + (point?.etaDays ?? delivery.etaDays) * DAY;
  const createdAt = Date.now();

  store.nextNumber += 1;
  const number = String(store.nextNumber);
  const stamp = new Date(createdAt).toISOString().slice(2, 10).replace(/-/g, "");

  const order: Order = {
    id: `SL-${stamp}-${number}`,
    number,
    createdAt: new Date(createdAt).toISOString(),
    status: "created",
    statusLabel: STATUS_LABELS.created,
    items,
    totalCount: totals.count,
    totalAmount: {
      ...totals.amount,
      amount: totals.amount.amount + delivery.price.amount,
    },
    totalWeight: totals.weight,
    delivery,
    pickupPoint: point,
    address: draft.address ?? null,
    payment,
    paid: !payment.requiresPostpaid,
    recipient: draft.recipient,
    etaLabel: etaLabelFor("created", etaAt, pickup),
    tracking: {
      trackNumber: null,
      carrier: pickup ? null : "СДЭК",
      steps: buildSteps("created", createdAt, etaAt, pickup),
    },
  };

  store.created.set(order.id, order);
  return order;
}

export { DELIVERY_METHODS, PAYMENT_METHODS };
