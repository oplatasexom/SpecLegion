import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ProductGallery } from "./product-gallery";

const images = [
  "/mock/products/item1.png",
  "/mock/products/item2.png",
  "/mock/products/item1.png",
];

const next = { name: "Следующее фото" };
const prev = { name: "Предыдущее фото" };

function activeDotIndex() {
  const dots = screen.getAllByRole("button", { name: /^Фото/ });
  return dots.findIndex((dot) => dot.getAttribute("aria-current") === "true");
}

describe("ProductGallery", () => {
  it("листает вперёд стрелкой", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} alt="Костюм" />);

    expect(activeDotIndex()).toBe(0);

    await user.click(screen.getByRole("button", next));
    expect(activeDotIndex()).toBe(1);

    await user.click(screen.getByRole("button", next));
    expect(activeDotIndex()).toBe(2);
  });

  it("листает назад стрелкой", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} alt="Костюм" />);

    await user.click(screen.getByRole("button", next));
    await user.click(screen.getByRole("button", prev));

    expect(activeDotIndex()).toBe(0);
  });

  it("блокирует стрелки на краях", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} alt="Костюм" />);

    expect(screen.getByRole("button", prev)).toBeDisabled();
    expect(screen.getByRole("button", next)).toBeEnabled();

    await user.click(screen.getByRole("button", next));
    await user.click(screen.getByRole("button", next));

    expect(screen.getByRole("button", prev)).toBeEnabled();
    expect(screen.getByRole("button", next)).toBeDisabled();
  });

  it("переключает фото по клику на точку", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} alt="Костюм" />);

    await user.click(screen.getAllByRole("button", { name: /^Фото/ })[2]);

    expect(activeDotIndex()).toBe(2);
  });

  it("не рисует стрелки и точки, когда фото одно", () => {
    render(<ProductGallery images={[images[0]]} alt="Костюм" />);

    expect(screen.queryByRole("button", next)).toBeNull();
    expect(screen.queryByRole("button", prev)).toBeNull();
    expect(screen.queryAllByRole("button", { name: /^Фото/ })).toHaveLength(0);
  });

  it("ссылка на товар под фото не дублирует заголовок для читалки", () => {
    const { container } = render(
      <ProductGallery images={images} alt="Костюм" href="/product/kostyum" />,
    );

    expect(container.querySelectorAll('a[href="/product/kostyum"]')).toHaveLength(3);
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
