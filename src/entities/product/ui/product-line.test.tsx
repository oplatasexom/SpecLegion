import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { makeProduct } from "@/shared/testing/product-factory";

import { ProductLine } from "./product-line";

function text(value: string, selector: "span" | "p") {
  return screen.getByText(
    (_, node) => node?.textContent?.replace(/\s/g, " ") === value,
    { selector },
  );
}

describe("ProductLine", () => {
  it("показывает цену за всю строку, а за штуку — отдельно", () => {
    render(
      <ProductLine
        product={makeProduct({ price: { amount: 5000, currency: "RUB", from: false } })}
        quantity={3}
      />,
    );

    expect(text("15 000 ₽", "span")).toBeInTheDocument();
    expect(text("3 × 5 000 ₽", "p")).toBeInTheDocument();
  });

  it("не повторяет цену за штуку, когда в строке одна штука", () => {
    render(<ProductLine product={makeProduct()} quantity={1} />);
    expect(screen.queryByText(/×/)).not.toBeInTheDocument();
  });

  it("умножает и старую цену: зачёркнутая должна считаться за то же количество", () => {
    render(
      <ProductLine
        product={makeProduct({
          price: { amount: 4290, currency: "RUB", from: false },
          oldPrice: { amount: 4990, currency: "RUB", from: false },
        })}
        quantity={2}
      />,
    );

    expect(text("8 580 ₽", "span")).toBeInTheDocument();
    expect(text("9 980 ₽", "span")).toBeInTheDocument();
  });

  it("не пишет «от» у цены, которая зависит от размера", () => {
    render(
      <ProductLine
        product={makeProduct({ price: { amount: 5000, currency: "RUB", from: true } })}
        quantity={2}
      />,
    );

    expect(text("10 000 ₽", "span")).toBeInTheDocument();
  });

  it("ставит бейджи по полям товара, а не по витринным подписям", () => {
    render(
      <ProductLine
        product={makeProduct({
          postpaid: true,
          stockCount: 4,
          badges: [{ kind: "hit", label: "Хит" }],
        })}
      />,
    );

    expect(screen.getByText("Постоплата")).toBeInTheDocument();
    expect(screen.getByText("Количество ограничено")).toBeInTheDocument();
    expect(screen.queryByText("Хит")).not.toBeInTheDocument();
  });

  it("не обещает ограниченный остаток у товара, которого нет в наличии", () => {
    render(
      <ProductLine
        product={makeProduct({ inStock: false, stockCount: null, postpaid: false })}
        unavailable
      />,
    );

    expect(screen.queryByText("Количество ограничено")).not.toBeInTheDocument();
    expect(screen.queryByText("Постоплата")).not.toBeInTheDocument();
  });

  it("ведёт фото и название на карточку товара", () => {
    const product = makeProduct({ slug: "sapogi-zashchitnye-uteplennye" });
    render(<ProductLine product={product} />);

    const links = screen.getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "/product/sapogi-zashchitnye-uteplennye");
    }
  });
});
