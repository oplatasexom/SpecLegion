import type { Order, OrderItem, OrderStatus } from "@/shared/api/types";

import { makeProduct } from "./product-factory";

export function makeOrderItem(overrides: Partial<OrderItem> = {}): OrderItem {
  const { quantity = 1, ...product } = overrides;
  return { ...makeProduct(product), quantity };
}

export function makeOrder(overrides: Partial<Order> = {}): Order {
  const status: OrderStatus = overrides.status ?? "in-transit";
  const items = overrides.items ?? [makeOrderItem()];

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price.amount * item.quantity,
    0,
  );

  return {
    id: "SL-260728-4417",
    number: "4417",
    createdAt: "2026-07-28T10:00:00+03:00",
    status,
    statusLabel: "В пути",
    items,
    totalCount,
    totalAmount: { amount: totalAmount, currency: "RUB", from: false },
    totalWeight: 2.1,
    delivery: {
      code: "pickup",
      title: "Самовывоз",
      note: "Из пункта выдачи — бесплатно",
      price: { amount: 0, currency: "RUB", from: false },
      etaDays: 1,
      icon: "pickup",
    },
    pickupPoint: {
      id: "obskiy",
      service: "own",
      title: "Склад на Обском",
      address: "г. Ростов-на-Дону, пер. Обский 122/1",
      workingHours: "пн–пт 9:00–18:00",
      etaDays: 0,
      lat: 47.2624,
      lon: 39.6836,
      default: true,
    },
    address: null,
    payment: {
      code: "card",
      title: "Картой онлайн",
      note: "МИР",
      requiresPostpaid: false,
    },
    paid: true,
    recipient: { firstName: "Алексей", lastName: "Ковалёв", phone: "+79286134005" },
    etaLabel: "Заберите завтра",
    tracking: {
      trackNumber: "RU418205537",
      carrier: "СДЭК",
      steps: [
        {
          status: "created",
          title: "Заказ оформлен",
          note: null,
          at: "2026-07-28T10:00:00+03:00",
          done: true,
        },
        {
          status: "packing",
          title: "Собираем на складе",
          note: null,
          at: "2026-07-29T11:00:00+03:00",
          done: true,
        },
        {
          status: "in-transit",
          title: "Передан в доставку",
          note: null,
          at: "2026-07-30T09:00:00+03:00",
          done: true,
        },
        {
          status: "at-pickup",
          title: "Прибыл в пункт выдачи",
          note: null,
          at: null,
          done: false,
        },
        { status: "delivered", title: "Получен", note: null, at: null, done: false },
      ],
    },
    ...overrides,
  };
}
