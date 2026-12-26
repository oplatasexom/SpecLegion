import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useCart } from "@/features/cart/model/cart-store";
import type { UserReview } from "@/shared/api/types";
import { makeOrder, makeOrderItem } from "@/shared/testing/order-factory";
import { makeProduct } from "@/shared/testing/product-factory";

import { Purchases } from "./purchases";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

const boots = makeOrderItem({ id: 102, title: "Ботинки утеплённые Легион" });
const suit = makeOrderItem({ id: 107, title: "Костюм зимний Труженик-Ультра" });

const reviewOnSuit: UserReview = {
  id: 9001,
  author: "Алексей К.",
  rating: 5,
  publishedAt: "2026-07-16T10:24:00+03:00",
  text: "Отработали морозы, никто не жаловался.",
  pros: null,
  cons: null,
  verified: true,
  product: makeProduct({ id: 107, title: "Костюм зимний Труженик-Ультра" }),
};

const orders = [
  makeOrder({
    id: "SL-260712-4288",
    number: "4288",
    status: "delivered",
    statusLabel: "Получен",
    items: [boots, suit],
    etaLabel: null,
  }),
];

beforeEach(() => {
  useCart.setState({ hydrated: true, lines: [] });
});

describe("Покупки", () => {
  it("группирует товары по заказам", () => {
    render(<Purchases orders={orders} reviews={[]} />);

    const section = screen
      .getByRole("heading", { name: "Заказ № 4288" })
      .closest("section")!;

    expect(within(section).getByText("Ботинки утеплённые Легион")).toBeInTheDocument();
    expect(
      within(section).getByText("Костюм зимний Труженик-Ультра"),
    ).toBeInTheDocument();
  });

  it("кладёт товар в корзину кнопкой «Купить снова»", async () => {
    const user = userEvent.setup();
    render(<Purchases orders={orders} reviews={[]} />);

    await user.click(
      screen.getByRole("button", { name: "Купить снова: Ботинки утеплённые Легион" }),
    );

    expect(useCart.getState().lines).toEqual([
      { productId: 102, quantity: 1, selected: true },
    ]);
  });

  it("меняет подпись кнопки, когда товар уже в корзине", async () => {
    const user = userEvent.setup();
    render(<Purchases orders={orders} reviews={[]} />);

    const button = screen.getByRole("button", {
      name: "Купить снова: Ботинки утеплённые Легион",
    });
    await user.click(button);

    expect(button).toHaveTextContent("В корзине: 1");
  });

  it("не предлагает купить снова то, чего нет в наличии", () => {
    render(
      <Purchases
        orders={[makeOrder({ items: [makeOrderItem({ id: 102, inStock: false })] })]}
        reviews={[]}
      />,
    );

    expect(screen.getByRole("button", { name: "Нет в наличии" })).toBeDisabled();
  });

  it("показывает свою оценку вместо предложения написать второй отзыв", () => {
    render(<Purchases orders={orders} reviews={[reviewOnSuit]} />);

    const line = screen.getByText("Костюм зимний Труженик-Ультра").closest("article")!;

    expect(within(line).getByText("Ваш отзыв")).toBeInTheDocument();
    expect(
      within(line).queryByRole("button", { name: "Оставить отзыв" }),
    ).not.toBeInTheDocument();
  });

  it("открывает форму отзыва прямо в покупках", async () => {
    const user = userEvent.setup();
    render(<Purchases orders={orders} reviews={[reviewOnSuit]} />);

    const line = screen.getByText("Ботинки утеплённые Легион").closest("article")!;
    await user.click(within(line).getByRole("button", { name: "Оставить отзыв" }));

    expect(await screen.findByRole("dialog")).toHaveTextContent("Отзыв о товаре");
    expect(screen.getByLabelText("Отзыв")).toBeInTheDocument();
  });
});
