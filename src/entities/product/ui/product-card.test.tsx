import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { makeProduct } from "@/shared/testing/product-factory";

import { ProductCard } from "./product-card";

const product = makeProduct({
  slug: "kostyum-zimniy-truzhenik-ultra",
  title: "Костюм зимний Труженик-Ультра (тк.Смесовая,210) брюки, т.серый/красный",
  oldPrice: { amount: 6180, currency: "RUB", from: false },
  rating: { value: 4.9, count: 128 },
  badges: [
    { kind: "hit", label: "Хит" },
    { kind: "recommended", label: "Рекомендуем" },
  ],
});

describe("ProductCard", () => {
  it("ведёт на карточку товара", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole("link", { name: product.title })).toHaveAttribute(
      "href",
      "/product/kostyum-zimniy-truzhenik-ultra",
    );
  });

  it("показывает артикул, бейджи и остаток", () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText(`Арт. ${product.article}`)).toBeInTheDocument();
    expect(screen.getByText("Хит")).toBeInTheDocument();
    expect(screen.getByText("Рекомендуем")).toBeInTheDocument();
    expect(screen.getByText("В наличии много")).toBeInTheDocument();
  });

  it("рисует зачёркнутую цену только при скидке", () => {
    const { container, rerender } = render(<ProductCard product={product} />);
    expect(container.querySelector(".line-through")).toBeInTheDocument();

    rerender(<ProductCard product={{ ...product, oldPrice: null }} />);
    expect(container.querySelector(".line-through")).toBeNull();
  });

  it("даёт точку на каждое фото", () => {
    render(<ProductCard product={product} />);

    expect(screen.getAllByRole("button", { name: /^Фото/ })).toHaveLength(2);
  });

  it("не рисует слоты, если их не передали", () => {
    render(<ProductCard product={product} />);

    expect(screen.queryByRole("button", { name: /избранное/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /корзину/i })).toBeNull();
  });

  it("рендерит переданные слоты и не создаёт вложенных ссылок", () => {
    const { container } = render(
      <ProductCard
        product={product}
        favoriteSlot={<button type="button">В избранное</button>}
        cartSlot={<button type="button">В корзину</button>}
      />,
    );

    expect(screen.getByRole("button", { name: "В избранное" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "В корзину" })).toBeInTheDocument();

    for (const link of container.querySelectorAll("a")) {
      expect(within(link).queryByRole("link")).toBeNull();
    }
  });
});
