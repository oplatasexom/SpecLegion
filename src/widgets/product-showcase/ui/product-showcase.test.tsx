import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { makeProduct } from "@/shared/testing/product-factory";

import { ProductShowcase } from "./product-showcase";

const products = Array.from({ length: 25 }, (_, i) => makeProduct({ id: i + 1 }));

function countCards() {
  return screen.getAllByRole("article").length;
}

describe("ProductShowcase", () => {
  it("показывает одну линию из пяти карточек по умолчанию", () => {
    render(
      <ProductShowcase
        id="best-offers"
        title="Лучшие предложения"
        products={products.slice(0, 20)}
        total={20}
      />,
    );

    expect(countCards()).toBe(5);
  });

  it("показывает две линии, когда задано initialRows=2", () => {
    render(
      <ProductShowcase
        id="seasonal-offers"
        title="Сезонные предложения"
        products={products}
        total={25}
        initialRows={2}
      />,
    );

    expect(countCards()).toBe(10);
  });

  it("раскрывает остальные карточки по кнопке и убирает её", async () => {
    const user = userEvent.setup();

    render(
      <ProductShowcase
        id="seasonal-offers"
        title="Сезонные предложения"
        products={products}
        total={25}
        initialRows={2}
      />,
    );

    const button = screen.getByRole("button", { name: /Загрузить ещё/ });
    expect(button).toHaveAccessibleName(/ещё 15 из 25 товаров/);

    await user.click(button);

    expect(countCards()).toBe(25);
    expect(screen.queryByRole("button", { name: /Загрузить ещё/ })).toBeNull();
  });

  it("не рисует кнопку, когда скрывать нечего", () => {
    render(
      <ProductShowcase
        id="best-offers"
        title="Лучшие предложения"
        products={products.slice(0, 5)}
        total={5}
      />,
    );

    expect(screen.queryByRole("button", { name: /Загрузить ещё/ })).toBeNull();
  });

  it("ничего не рендерит на пустом списке", () => {
    const { container } = render(
      <ProductShowcase id="best-offers" title="Лучшие предложения" products={[]} total={0} />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
