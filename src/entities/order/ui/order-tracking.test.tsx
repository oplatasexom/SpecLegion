import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { makeOrder } from "@/shared/testing/order-factory";

import { OrderTracking } from "./order-tracking";

describe("OrderTracking", () => {
  it("показывает все шаги в порядке жизни заказа", () => {
    const tracking = makeOrder().tracking;
    render(<OrderTracking tracking={tracking} />);

    const titles = screen
      .getAllByRole("listitem")
      .map((node) => node.querySelector("p")?.textContent);

    expect(titles).toEqual(tracking.steps.map((step) => step.title));
  });

  it("датирует пройденные шаги и молчит о будущих", () => {
    render(<OrderTracking tracking={makeOrder().tracking} />);

    const done = screen.getByText("Передан в доставку").closest("div")!;
    const pending = screen.getByText("Получен").closest("div")!;

    expect(done.textContent).toMatch(/\d{1,2} \p{Ll}+/u);
    expect(pending.textContent).not.toMatch(/\d{1,2}:\d{2}/);
  });

  it("показывает примечание к шагу, когда оно есть", () => {
    const order = makeOrder();
    order.tracking.steps[3] = {
      ...order.tracking.steps[3]!,
      done: true,
      at: "2026-07-31T09:00:00+03:00",
      note: "Заказ ждёт 5 дней с момента поступления",
    };

    render(<OrderTracking tracking={order.tracking} />);

    expect(
      screen.getByText("Заказ ждёт 5 дней с момента поступления"),
    ).toBeInTheDocument();
  });

  it("переживает заказ, у которого пройден только первый шаг", () => {
    const tracking = {
      trackNumber: null,
      carrier: null,
      steps: [
        {
          status: "created" as const,
          title: "Заказ оформлен",
          note: null,
          at: "2026-07-31T12:00:00+03:00",
          done: true,
        },
        {
          status: "delivered" as const,
          title: "Получен",
          note: null,
          at: null,
          done: false,
        },
      ],
    };

    render(<OrderTracking tracking={tracking} />);

    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
