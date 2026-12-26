import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { CatalogQuery, ProductPage } from "@/shared/api/types";
import { makeProduct } from "@/shared/testing/product-factory";

import { CatalogGrid } from "./catalog-grid";

const get = vi.hoisted(() => vi.fn());

vi.mock("@/shared/api/catalog-client", () => ({ catalogApi: { GET: get } }));

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/catalog/spetsodezhda",
}));

const PER_PAGE = 15;
const TOTAL = 38;

function makePage(page: number, total = TOTAL): ProductPage {
  const totalPages = Math.ceil(total / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const count = Math.max(Math.min(total - start, PER_PAGE), 0);

  return {
    items: Array.from({ length: count }, (_, index) =>
      makeProduct({ id: start + index + 1 }),
    ),
    page,
    perPage: PER_PAGE,
    total,
    totalPages,
  };
}

const query: CatalogQuery = {
  category: "spetsodezhda",
  availability: "any",
  offer: "all",
  sort: "popular",
  page: 1,
  perPage: PER_PAGE,
};

function renderGrid(initial: ProductPage) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  return render(
    <QueryClientProvider client={client}>
      <CatalogGrid initial={initial} query={query} view="grid-5" />
    </QueryClientProvider>,
  );
}

const moreButton = () => screen.queryByRole("button", { name: /Показать ещё/ });
const countCards = () => screen.getAllByRole("article").length;

describe("CatalogGrid", () => {
  beforeEach(() => {
    get.mockReset();
    get.mockImplementation(
      async (_path: string, options: { params: { query: { page: number } } }) => ({
        data: makePage(options.params.query.page),
        error: undefined,
      }),
    );
  });

  it("рисует порцию, пришедшую с сервера, без похода в сеть", () => {
    renderGrid(makePage(1));

    expect(countCards()).toBe(PER_PAGE);
    expect(get).not.toHaveBeenCalled();
  });

  it("дописывает следующую порцию к уже показанным", async () => {
    const user = userEvent.setup();
    renderGrid(makePage(1));

    await user.click(moreButton()!);

    expect(await screen.findByText("Товар 16")).toBeInTheDocument();
    expect(countCards()).toBe(PER_PAGE * 2);
    expect(screen.getByText("Товар 1")).toBeInTheDocument();
  });

  it("оставляет кнопку после первого нажатия и убирает, когда товары кончились", async () => {
    const user = userEvent.setup();
    renderGrid(makePage(1));

    await user.click(moreButton()!);
    await screen.findByText("Товар 16");
    expect(moreButton()).not.toBeNull();

    await user.click(moreButton()!);
    await screen.findByText("Товар 31");

    expect(countCards()).toBe(TOTAL);
    expect(moreButton()).toBeNull();
  });

  it("не показывает кнопку, когда всё поместилось в одну порцию", () => {
    renderGrid(makePage(1, 8));

    expect(countCards()).toBe(8);
    expect(moreButton()).toBeNull();
  });

  it("считает уже показанные товары от начала выдачи, а не от страницы", async () => {
    const user = userEvent.setup();
    renderGrid(makePage(2));

    expect(screen.getByText(/Показано 30 из 38 товаров/)).toBeInTheDocument();

    await user.click(moreButton()!);
    await screen.findByText("Товар 31");

    expect(screen.queryByText(/Показано/)).toBeNull();
  });

  it("вместо пустой сетки показывает подсказку", () => {
    renderGrid(makePage(1, 0));

    expect(screen.getByText("Ничего не нашлось")).toBeInTheDocument();
    expect(screen.queryByRole("article")).toBeNull();
  });

  it("строит ссылки пагинации от текущего адреса", () => {
    renderGrid(makePage(1));

    expect(screen.getByRole("link", { name: "Страница 2" })).toHaveAttribute(
      "href",
      "/catalog/spetsodezhda?page=2",
    );
    expect(screen.getByRole("link", { name: "Страница 1" })).toHaveAttribute(
      "href",
      "/catalog/spetsodezhda",
    );
  });
});
