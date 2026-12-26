import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { Category } from "@/shared/api/types";

import { CategoryCard } from "./category-card";

const category: Category = {
  id: 2,
  slug: "spetsobuv",
  title: "Спецобувь",
  icon: "cat-02-spetsobuv",
  productCount: 496,
  subcategories: [
    { slug: "zima-leto", title: "зима/лето" },
    { slug: "esd", title: "ESD" },
  ],
};

describe("CategoryCard", () => {
  it("ведёт на каталог категории", () => {
    render(<CategoryCard category={category} />);

    expect(screen.getByRole("link", { name: "Спецобувь" })).toHaveAttribute(
      "href",
      "/catalog/spetsobuv",
    );
  });

  it("чипы ведут на ЧПУ категории с подкатегорией", () => {
    render(<CategoryCard category={category} />);

    expect(screen.getByRole("link", { name: "зима/лето" })).toHaveAttribute(
      "href",
      "/catalog/spetsobuv/zima-leto",
    );
    expect(screen.getByRole("link", { name: "ESD" })).toHaveAttribute(
      "href",
      "/catalog/spetsobuv/esd",
    );
  });

  it("не создаёт вложенных ссылок — это невалидный HTML и ломает клавиатуру", () => {
    const { container } = render(<CategoryCard category={category} />);

    for (const link of container.querySelectorAll("a")) {
      expect(within(link).queryByRole("link")).toBeNull();
    }
  });

  it("не рисует список подкатегорий, когда их нет", () => {
    render(<CategoryCard category={{ ...category, subcategories: [] }} />);

    expect(screen.getAllByRole("link")).toHaveLength(1);
  });
});
