import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { makeOrder, makeOrderItem } from "@/shared/testing/order-factory";

import { OrderCard } from "./order-card";

describe("OrderCard", () => {
  it("ведёт на страницу заказа", () => {
    render(<OrderCard order={makeOrder({ id: "SL-260728-4417" })} />);

    expect(screen.getByRole("link", { name: /Заказ № 4417/ })).toHaveAttribute(
      "href",
      "/account/orders/SL-260728-4417",
    );
  });

  it("показывает статус подписью с бэкенда, а не собранной по коду", () => {
    render(
      <OrderCard
        order={makeOrder({ status: "at-pickup", statusLabel: "Ждёт в пункте выдачи" })}
      />,
    );

    expect(screen.getByText("Ждёт в пункте выдачи")).toBeInTheDocument();
  });

  it("называет первый товар и считает остальные", () => {
    render(
      <OrderCard
        order={makeOrder({
          items: [
            makeOrderItem({ id: 101, title: "Сапоги защитные" }),
            makeOrderItem({ id: 106, title: "Костюм зимний" }),
            makeOrderItem({ id: 104, title: "Костюм рабочий" }),
          ],
        })}
      />,
    );

    expect(screen.getByText(/Сапоги защитные/)).toBeInTheDocument();
    expect(screen.getByText(/и ещё 2/)).toBeInTheDocument();
  });

  it("не приписывает «и ещё», когда товар один", () => {
    render(<OrderCard order={makeOrder({ items: [makeOrderItem()] })} />);
    expect(screen.queryByText(/и ещё/)).not.toBeInTheDocument();
  });

  it("показывает количество, сумму и срок", () => {
    render(
      <OrderCard
        order={makeOrder({
          items: [
            makeOrderItem({
              price: { amount: 5000, currency: "RUB", from: false },
              quantity: 2,
            }),
          ],
          etaLabel: "Заберите завтра",
        })}
      />,
    );

    const line = screen.getByText(/2 товара/);
    expect(line.textContent?.replace(/\s/g, " ")).toContain("10 000 ₽");
    expect(screen.getByText(/Заберите завтра/)).toBeInTheDocument();
  });

  it("молчит о сроке у полученного заказа", () => {
    render(
      <OrderCard
        order={makeOrder({
          status: "delivered",
          statusLabel: "Получен",
          etaLabel: null,
        })}
      />,
    );

    expect(screen.queryByText(/Заберите|Доставим/)).not.toBeInTheDocument();
  });

  it("сворачивает длинный заказ в стопку фото со счётчиком", () => {
    render(
      <OrderCard
        order={makeOrder({
          items: [101, 102, 103, 104, 105].map((id) => makeOrderItem({ id })),
        })}
      />,
    );

    expect(document.querySelectorAll("img")).toHaveLength(3);
    expect(screen.getByText("+2")).toBeInTheDocument();
  });
});
