import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { FilterOption } from "@/shared/api/types";

import { buildFilters } from "@/shared/api/mock/catalog-engine";
import { ViewToggle } from "./view-toggle";
import { ActiveFilters } from "./active-filters";
import { SubcategoryFilter } from "./subcategory-filter";

const route = vi.hoisted(() => ({
  pathname: "/catalog/spetsodezhda",
  params: new URLSearchParams(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => route.pathname,
  useSearchParams: () => route.params,
}));

const options: FilterOption[] = [
  { value: "zimnyaya", label: "зимняя", count: 41 },
  { value: "letnyaya", label: "летняя", count: 38 },
  { value: "dlya-mediciny", label: "для медицины", count: 0 },
];

function hrefOf(name: string) {
  return screen.getByRole("link", { name: new RegExp(name) }).getAttribute("href");
}

beforeEach(() => {
  route.pathname = "/catalog/spetsodezhda";
  route.params = new URLSearchParams();
});

describe("SubcategoryFilter", () => {
  it("строит ссылку на раздел внутри своей категории", () => {
    render(<SubcategoryFilter options={options} />);

    expect(hrefOf("зимняя")).toBe("/catalog/spetsodezhda/zimnyaya");
    expect(hrefOf("Все разделы")).toBe("/catalog/spetsodezhda");
  });

  it("переносит остальные фильтры в новый адрес, но сбрасывает страницу", () => {
    route.params = new URLSearchParams("availability=low&sort=price-asc&page=3");
    render(<SubcategoryFilter options={options} />);

    const href = hrefOf("летняя")!;
    expect(href).toContain("/catalog/spetsodezhda/letnyaya?");
    expect(href).toContain("availability=low");
    expect(href).toContain("sort=price-asc");
    expect(href).not.toContain("page=");
  });

  it("отмечает текущий раздел", () => {
    route.pathname = "/catalog/spetsodezhda/zimnyaya";
    render(<SubcategoryFilter options={options} />);

    expect(screen.getByRole("link", { name: /зимняя/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(screen.getByRole("link", { name: /летняя/ })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("показывает счётчики и не прячет пустой раздел", () => {
    render(<SubcategoryFilter options={options} />);

    expect(screen.getByRole("link", { name: /зимняя/ })).toHaveTextContent("41");
    expect(screen.getByRole("link", { name: /для медицины/ })).toHaveTextContent("0");
  });

  it("ничего не рендерит вне категории", () => {
    route.pathname = "/catalog";
    const { container } = render(<SubcategoryFilter options={options} />);

    expect(container).toBeEmptyDOMElement();
  });
});

it("крестик раздела сохраняет оба бренда, поиск, вид и сортировку", () => {
  route.params = new URLSearchParams(
    "q=куртка&brand=a&brand=b&sort=price-asc&view=grid-3&page=2",
  );
  render(
    <ActiveFilters
      filters={buildFilters({})}
      basePath="/catalog/spetsodezhda"
      subcategory={{ title: "зимняя", href: "/catalog/spetsodezhda" }}
    />,
  );
  const target = new URL(hrefOf("зимняя")!, "https://test.local");
  expect(target.pathname).toBe("/catalog/spetsodezhda");
  expect([...target.searchParams]).toEqual(
    [...route.params].filter(([key]) => key !== "page"),
  );
});

it("не обещает пять колонок для плотной сетки на телефоне", () => {
  render(<ViewToggle />);
  expect(screen.getByRole("button", { name: "Плотная сетка" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  expect(screen.getByRole("button", { name: "Крупная сетка" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
});
