import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useBookmarks, useFavorites } from "@/features/collections/model/stores";
import { makeProduct } from "@/shared/testing/product-factory";

import { CollectionPage } from "./collection-page";

const get = vi.hoisted(() => vi.fn());
vi.mock("@/shared/api/catalog-client", () => ({ catalogApi: { GET: get } }));

const boots = makeProduct({ id: 101, title: "Сапоги защитные утеплённые" });
const jacket = makeProduct({ id: 108, title: "Куртка утеплённая Бригадир" });

function renderPage(kind: "favorites" | "bookmarks") {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });

  return render(
    <QueryClientProvider client={client}>
      <CollectionPage kind={kind} />
    </QueryClientProvider>,
  );
}

function requestedIds() {
  return get.mock.calls[0]![1].params.query.ids;
}

beforeEach(() => {
  get.mockReset();
  get.mockResolvedValue({
    data: { items: [jacket, boots], page: 1, perPage: 2, total: 2, totalPages: 1 },
    error: undefined,
  });

  useFavorites.setState({ hydrated: true, ids: [101, 108] });
  useBookmarks.setState({ hydrated: true, ids: [] });
});

describe("Избранное и закладки", () => {
  it("показывает карточки отложенных товаров", async () => {
    renderPage("favorites");

    expect(await screen.findByText("Сапоги защитные утеплённые")).toBeInTheDocument();
    expect(screen.getByText("Куртка утеплённая Бригадир")).toBeInTheDocument();
    expect(screen.getByText("2 товара")).toBeInTheDocument();
  });

  it("просит товары в обратном порядке: последнее отложенное — сверху", async () => {
    renderPage("favorites");
    await screen.findByText("Сапоги защитные утеплённые");

    expect(requestedIds()).toEqual([108, 101]);
  });

  it("очищает список одной кнопкой", async () => {
    const user = userEvent.setup();
    renderPage("favorites");
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "Очистить список" }));

    expect(useFavorites.getState().ids).toEqual([]);
  });

  it("зовёт свой стор, а не соседний", async () => {
    useBookmarks.setState({ hydrated: true, ids: [101] });
    renderPage("bookmarks");
    await screen.findByText("Закладки");

    expect(requestedIds()).toEqual([101]);
  });

  it("подписывает пустое состояние по-разному в избранном и закладках", async () => {
    useFavorites.setState({ hydrated: true, ids: [] });
    const { unmount } = renderPage("favorites");

    expect(await screen.findByText("В избранном пока пусто")).toBeInTheDocument();
    unmount();

    renderPage("bookmarks");
    expect(await screen.findByText("Закладок пока нет")).toBeInTheDocument();
  });

  it("не ходит за товарами, когда список пуст", async () => {
    useFavorites.setState({ hydrated: true, ids: [] });
    renderPage("favorites");

    await screen.findByText("В избранном пока пусто");
    expect(get).not.toHaveBeenCalled();
  });

  it("ведёт из пустого списка в каталог", async () => {
    useFavorites.setState({ hydrated: true, ids: [] });
    renderPage("favorites");

    expect(
      await screen.findByRole("link", { name: "Перейти в каталог" }),
    ).toHaveAttribute("href", "/catalog");
  });

  it("даёт повторить попытку, если товары не загрузились", async () => {
    get.mockResolvedValue({ data: undefined, error: { message: "нет сети" } });
    renderPage("favorites");

    expect(await screen.findByText(/Не удалось загрузить список/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Попробовать ещё раз" }),
    ).toBeInTheDocument();
  });

  it("ждёт гидратации, а не показывает «пусто» на серверной разметке", () => {
    useFavorites.setState({ hydrated: false, ids: [] });
    renderPage("favorites");

    expect(screen.getByText("Загружаем список…")).toBeInTheDocument();
    expect(screen.queryByText("В избранном пока пусто")).not.toBeInTheDocument();
  });
});
