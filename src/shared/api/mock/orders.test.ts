import { describe, expect, it } from "vitest";

import { findById } from "./catalog-fixture";
import { createOrder, findOrder, ordersByStatus } from "./orders";

describe("заказы", () => {
  it("собирает позиции из товаров каталога", () => {
    const orders = ordersByStatus();
    expect(orders.length).toBeGreaterThan(0);

    for (const order of orders) {
      expect(order.items.length, order.id).toBeGreaterThan(0);

      for (const item of order.items) {
        const inCatalog = findById(item.id);

        expect(inCatalog, `${order.id}: ${item.id}`).toBeDefined();
        expect(item.article).toBe(inCatalog!.article);
        expect(item.title).toBe(inCatalog!.title);
      }
    }
  });

  it("считает сумму, количество и вес по позициям", () => {
    for (const order of ordersByStatus()) {
      const amount = order.items.reduce(
        (sum, item) => sum + item.price.amount * item.quantity,
        0,
      );
      const count = order.items.reduce((sum, item) => sum + item.quantity, 0);

      expect(order.totalAmount.amount, order.id).toBe(
        amount + order.delivery.price.amount,
      );
      expect(order.totalCount, order.id).toBe(count);
      expect(order.totalWeight, order.id).not.toBeNull();
    }
  });

  it("делит заказы на действующие и полученные", () => {
    const active = ordersByStatus("active");
    const completed = ordersByStatus("completed");

    expect(active.length).toBeGreaterThan(0);
    expect(completed.length).toBeGreaterThan(0);

    expect(active.every((order) => order.status !== "delivered")).toBe(true);
    expect(completed.every((order) => order.status === "delivered")).toBe(true);
  });

  it("отмечает пройденные шаги отслеживания и не забегает вперёд", () => {
    const order = ordersByStatus("active").find(
      (item) => item.status === "in-transit",
    )!;

    const done = order.tracking.steps.filter((step) => step.done);
    const pending = order.tracking.steps.filter((step) => !step.done);

    expect(done.map((step) => step.status)).toEqual([
      "created",
      "packing",
      "in-transit",
    ]);
    expect(done.every((step) => step.at != null)).toBe(true);
    expect(pending.every((step) => step.at == null)).toBe(true);
  });

  it("не показывает шаг «прибыл в пункт» у курьерского заказа", () => {
    const courier = ordersByStatus().find(
      (order) => order.delivery.code === "courier",
    )!;

    expect(courier.tracking.steps.some((step) => step.status === "at-pickup")).toBe(
      false,
    );
  });

  const draft = {
    items: [{ productId: 101, quantity: 2 }],
    delivery: "pickup" as const,
    pickupPointId: "obskiy",
    address: null,
    payment: "card" as const,
    recipient: { firstName: "Иван", lastName: "Петров", phone: "+79001234567" },
    comment: null,
  };

  it.each([
    [2, 350, 10350],
    [3, 0, 15000],
    [4, 0, 20000],
  ])("учитывает доставку в итоге при заказе %i пар", (quantity, shipping, total) => {
    const order = createOrder({
      ...draft,
      items: [{ productId: 101, quantity }],
      delivery: "courier",
      address: "Ростов-на-Дону, Тестовая 1",
    });
    if ("error" in order) throw new Error(order.error);
    expect(order.delivery.price.amount).toBe(shipping);
    expect(findOrder(order.id)?.totalAmount.amount).toBe(total);
  });

  it("фиксирует цену выбранного объёма по реестру для каждой строки", () => {
    const order = createOrder({
      ...draft,
      items: [
        { productId: 111, quantity: 1, variantId: "volume=5" },
        { productId: 111, quantity: 2, variantId: "volume=10" },
      ],
    });
    if ("error" in order) throw new Error(order.error);
    expect(order.totalAmount.amount).toBe(1770);
    expect(order.totalWeight).toBeNull();
    expect(order.items[1]).toMatchObject({
      variantId: "volume=10",
      price: { amount: 690 },
    });
    expect(order.items[1]!.title).toContain("10 л");
  });

  it.each(["size=44&color=chernyy", "size=99&color=chernyy", "volume=10"])(
    "отказывает для недоступного или чужого варианта %s",
    (variantId) => {
      expect(
        createOrder({ ...draft, items: [{ productId: 101, quantity: 1, variantId }] }),
      ).toHaveProperty("error");
    },
  );

  it("проверяет общий остаток всех размеров даже в разных строках", () => {
    const items = [
      {
        productId: 108,
        quantity: 6,
        variantId: "size=44-46&height=170-176&color=t-siniy",
      },
      {
        productId: 108,
        quantity: 5,
        variantId: "size=48-50&height=170-176&color=t-siniy",
      },
    ];
    expect(createOrder({ ...draft, items })).toHaveProperty("totalCount", 11);
    items[1]!.quantity++;
    expect(createOrder({ ...draft, items })).toHaveProperty("error");
  });

  it("не создаёт частичный заказ при пропавшей позиции", () => {
    expect(
      createOrder({
        ...draft,
        items: [...draft.items, { productId: 999999, quantity: 1 }],
      }),
    ).toHaveProperty("error");
  });

  it("создаёт заказ и находит его по идентификатору", () => {
    const order = createOrder(draft);
    if ("error" in order) throw new Error(order.error);

    expect(order.status).toBe("created");
    expect(order.items[0]!.quantity).toBe(2);
    expect(order.totalAmount.amount).toBe(findById(101)!.price.amount * 2);
    expect(order.recipient.firstName).toBe("Иван");
    expect(findOrder(order.id)).toEqual(order);
  });

  it("выдаёт разные номера двум заказам подряд", () => {
    const first = createOrder(draft);
    const second = createOrder(draft);

    if ("error" in first || "error" in second) throw new Error("заказ не создан");
    expect(first.id).not.toBe(second.id);
  });

  it("не пропускает оплату при получении для товаров без постоплаты", () => {
    const result = createOrder({
      ...draft,
      items: [{ productId: 110, quantity: 1 }],
      payment: "on-delivery",
    });

    expect(result).toEqual({
      error: "Оплата при получении недоступна для части товаров заказа",
    });
  });

  it("требует адрес для доставки курьером", () => {
    const result = createOrder({ ...draft, delivery: "courier", address: null });
    expect(result).toEqual({ error: "Для доставки курьером нужен адрес" });
  });

  it("отказывает, если товара нет в каталоге", () => {
    const result = createOrder({
      ...draft,
      items: [{ productId: 999999, quantity: 1 }],
    });
    expect(result).toEqual({ error: "В заказе нет товаров из каталога" });
  });

  it("держит созданные заказы на globalThis, а не в переменной модуля", () => {
    const order = createOrder(draft);
    if ("error" in order) throw new Error(order.error);

    const store = (
      globalThis as unknown as Record<symbol, { created: Map<string, unknown> }>
    )[Symbol.for("speclegion.mock.orders")];

    expect(store).toBeDefined();
    expect(store.created.has(order.id)).toBe(true);
  });
});
