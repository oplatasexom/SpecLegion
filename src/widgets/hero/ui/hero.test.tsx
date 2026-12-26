import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { Product } from "@/shared/api/types";

import { Hero } from "./hero";

function makeSlide(id: number, title: string): Product {
  return {
    id,
    slug: `tovar-${id}`,
    title,
    shortTitle: title,
    subtitle: "на ПУ/ПУ подошве\nс металлическим подноском",
    categorySlug: "spetsobuv",
    price: { amount: 5000, currency: "RUB", from: true },
    rating: { value: 4.9, count: 137 },
    badges: [{ kind: "hit", label: "Хит" }],
    certifications: [
      {
        code: "tn",
        label: "Защита от пониженных температур",
        mark: "Тн",
        description: "Утеплённая конструкция для работы на холоде.",
      },
    ],
    images: ["/mock/products/sapogi-zashchitnye-uteplennye.png"],
    inStock: true,
  };
}

const slides = [
  makeSlide(101, "Сапоги защитные утеплённые"),
  makeSlide(102, "Ботинки утеплённые Легион"),
  makeSlide(103, "Костюм рабочий Мастер"),
];

describe("Hero", () => {
  it("рисует все слайды и ведёт каждый на свой товар", () => {
    render(<Hero products={slides} />);

    for (const slide of slides) {
      expect(screen.getByText(slide.title)).toBeInTheDocument();
    }

    const links = screen.getAllByRole("link", { name: "Перейти к товару" });
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/product/tovar-101",
      "/product/tovar-102",
      "/product/tovar-103",
    ]);
  });

  it("оставляет на странице ровно один H1", () => {
    render(<Hero products={slides} />);

    const headings = screen.getAllByRole("heading", { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent("Сапоги защитные утеплённые");
  });

  it("даёт стрелки листания, когда слайдов больше одного", () => {
    render(<Hero products={slides} />);

    expect(screen.getByRole("button", { name: "Предыдущий слайд" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Следующий слайд" })).toBeInTheDocument();
  });

  it("не рисует стрелки на единственном слайде", () => {
    render(<Hero products={slides.slice(0, 1)} />);

    expect(screen.queryByRole("button", { name: "Следующий слайд" })).toBeNull();
  });

  it("ничего не рендерит без слайдов", () => {
    const { container } = render(<Hero products={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("не дорисовывает знаки защиты поверх фото: они впечатаны в снимок", () => {
    render(<Hero products={slides} />);

    expect(screen.queryByTitle("Защита от пониженных температур")).toBeNull();
  });
});
