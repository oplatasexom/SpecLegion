import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useCart } from "@/features/cart/model/cart-store";
import type { PickupPoint } from "@/shared/api/types";
import { makeProduct } from "@/shared/testing/product-factory";

import { queryCatalog } from "@/shared/api/mock/catalog-engine";
import { InteractiveProductCard } from "@/widgets/product-card/ui/interactive-product-card";
import { Cart } from "./cart";

const get = vi.hoisted(() => vi.fn());
vi.mock("@/shared/api/catalog-client", () => ({ catalogApi: { GET: get } }));

const boots = makeProduct({
  id: 101,
  title: "Сапоги защитные утеплённые",
  price: { amount: 5000, currency: "RUB", from: false },
  oldPrice: { amount: 5900, currency: "RUB", from: false },
  weight: 2.1,
  stockCount: 184,
  postpaid: true,
});

const jacket = makeProduct({
  id: 108,
  title: "Куртка утеплённая Бригадир",
  price: { amount: 6300, currency: "RUB", from: false },
  oldPrice: null,
  weight: 1.4,
  stockCount: 4,
  postpaid: true,
  stockLabel: "Осталось мало",
});

const axle = makeProduct({
  id: 110,
  title: "Мост задний в сборе",
  price: { amount: 17900, currency: "RUB", from: false },
  oldPrice: null,
  weight: 118,
  stockCount: 6,
  postpaid: false,
});

const gone = makeProduct({
  id: 1028,
  title: "Халат рабочий Легион",
  price: { amount: 2400, currency: "RUB", from: false },
  oldPrice: null,
  inStock: false,
  stockCount: null,
  postpaid: false,
  stockLabel: "Ожидается",
});

const points: PickupPoint[] = [
  {
    id: "obskiy",
    service: "own",
    title: "Склад на Обском",
    address: "г. Ростов-на-Дону, пер. Обский 122/1",
    workingHours: "пн–пт 9:00–18:00",
    etaDays: 0,
    lat: 47.2624,
    lon: 39.6836,
    default: true,
  },
];

function renderCart() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });

  return render(
    <QueryClientProvider client={client}>
      <Cart pickupPoints={points} />
    </QueryClientProvider>,
  );
}

function summary() {
  return screen.getByRole("heading", { name: "Ваш заказ" }).closest("div")!;
}

beforeEach(() => {
  get.mockReset();
  get.mockResolvedValue({
    data: {
      items: [boots, jacket, axle, gone],
      page: 1,
      perPage: 4,
      total: 4,
      totalPages: 1,
    },
    error: undefined,
  });

  useCart.setState({
    hydrated: true,
    lines: [
      { productId: 101, quantity: 2, selected: true },
      { productId: 108, quantity: 1, selected: true },
      { productId: 110, quantity: 1, selected: false },
      { productId: 1028, quantity: 3, selected: false },
    ],
  });
});

function byNumber(ids: number[]) {
  return [...ids].sort((a, b) => a - b);
}

describe("Корзина", () => {
  it("разводит доступные товары и закончившиеся по разным блокам", async () => {
    renderCart();

    expect(await screen.findByText("Сапоги защитные утеплённые")).toBeInTheDocument();

    const unavailable = screen
      .getByRole("heading", { name: "Нет в наличии" })
      .closest("section")!;

    expect(within(unavailable).getByText("Халат рабочий Легион")).toBeInTheDocument();
    expect(
      within(unavailable).queryByText("Сапоги защитные утеплённые"),
    ).not.toBeInTheDocument();
  });

  it("считает итог только по отмеченным строкам", async () => {
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(within(summary()).getByText(/16 300/)).toBeInTheDocument();
    expect(within(summary()).getByText("3 товара")).toBeInTheDocument();
  });

  it("показывает общий вес заказа", async () => {
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(within(summary()).getByText("5,6 кг")).toBeInTheDocument();
  });

  it("считает скидку по зачёркнутым ценам отмеченных строк", async () => {
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(within(summary()).getByText(/1 800/)).toBeInTheDocument();
  });

  it("«Выбрать все» не трогает то, чего нет в наличии", async () => {
    const user = userEvent.setup();
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("checkbox", { name: "Выбрать все" }));

    const selected = useCart
      .getState()
      .lines.filter((line) => line.selected)
      .map((line) => line.productId);

    expect(byNumber(selected)).toEqual([101, 108, 110]);
  });

  it("снимает отметку со всех, если все были отмечены", async () => {
    const user = userEvent.setup();
    useCart.setState({
      hydrated: true,
      lines: [
        { productId: 101, quantity: 1, selected: true },
        { productId: 108, quantity: 1, selected: true },
        { productId: 110, quantity: 1, selected: true },
      ],
    });
    get.mockResolvedValue({
      data: {
        items: [boots, jacket, axle],
        page: 1,
        perPage: 3,
        total: 3,
        totalPages: 1,
      },
      error: undefined,
    });

    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    const all = screen.getByRole("checkbox", { name: "Выбрать все" });
    expect(all).toBeChecked();

    await user.click(all);
    expect(useCart.getState().lines.every((line) => !line.selected)).toBe(true);
  });

  it("удаляет отмеченные товары одной кнопкой", async () => {
    const user = userEvent.setup();
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "Удалить выбранные" }));

    expect(byNumber(useCart.getState().lines.map((l) => l.productId))).toEqual([
      110, 1028,
    ]);
  });

  it("ограничивает счётчик остатком на складе", async () => {
    const user = userEvent.setup();
    renderCart();
    await screen.findByText("Куртка утеплённая Бригадир");

    const field = screen.getByRole("textbox", {
      name: "Количество «Куртка утеплённая Бригадир»",
    });

    await user.clear(field);
    await user.type(field, "50");
    await user.tab();

    expect(field).toHaveValue("4");
    expect(useCart.getState().lines.find((l) => l.productId === 108)!.quantity).toBe(4);
  });

  it("не даёт оформить заказ, пока ничего не отмечено", async () => {
    const user = userEvent.setup();
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("checkbox", { name: "Выбрать все" }));
    await user.click(screen.getByRole("checkbox", { name: "Выбрать все" }));

    expect(screen.getByRole("button", { name: "Перейти к оформлению" })).toBeDisabled();
  });

  it("повторяет итог в прилипшей полосе для узких экранов", async () => {
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    const bar = screen
      .getByRole("link", { name: "К оформлению" })
      .closest("div")!.parentElement!;

    expect(within(bar).getByText(/16 300/)).toBeInTheDocument();
    expect(within(summary()).getByText(/16 300/)).toBeInTheDocument();
  });

  it("гасит кнопку в полосе, когда ничего не отмечено", async () => {
    const user = userEvent.setup();
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("checkbox", { name: "Выбрать все" }));
    await user.click(screen.getByRole("checkbox", { name: "Выбрать все" }));

    expect(screen.getByRole("button", { name: "К оформлению" })).toBeDisabled();
  });

  it("показывает адрес пункта выдачи, выбранного по умолчанию", async () => {
    renderCart();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(
      screen.getByText("г. Ростов-на-Дону, пер. Обский 122/1"),
    ).toBeInTheDocument();
  });

  it("предлагает каталог, когда корзина пуста", async () => {
    useCart.setState({ hydrated: true, lines: [] });
    renderCart();

    expect(await screen.findByText("В корзине пока пусто")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Перейти в каталог" })).toHaveAttribute(
      "href",
      "/catalog",
    );
    expect(get).not.toHaveBeenCalled();
  });

  it("даёт повторить попытку, если товары не загрузились", async () => {
    get.mockResolvedValue({ data: undefined, error: { message: "нет сети" } });
    renderCart();

    expect(
      await screen.findByText(/Не удалось загрузить товары корзины/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Попробовать ещё раз" }),
    ).toBeInTheDocument();
  });
});

it("показывает две фасовки отдельными строками с верными ссылками и суммой", async () => {
  useCart.setState({
    lines: ["volume=5", "volume=10"].map((variantId) => ({
      productId: 111,
      variantId,
      quantity: 1,
      selected: true,
    })),
  });
  get.mockResolvedValue({ data: queryCatalog({ ids: [111] }) });
  renderCart();
  await screen.findByText("Ваш заказ");
  expect(summary()).toHaveTextContent("1 080 ₽");
  expect(summary()).not.toHaveTextContent("Общий вес");
  expect(
    screen.getByRole("heading", { name: /10 л/ }).querySelector("a"),
  ).toHaveAttribute("href", "/product/nezamerzayka-30?volume=10");
  expect(
    screen.getAllByRole("link", { name: "Купить" }).map((a) => a.getAttribute("href")),
  ).toContain("/checkout?only=111%3Avolume%3D10");
  await userEvent.click(screen.getByRole("checkbox", { name: /Оплатить.*10 л/ }));
  await userEvent.click(screen.getByText("Удалить выбранные"));
  expect(useCart.getState().lines.map((l) => l.variantId)).toEqual(["volume=10"]);
});

it("повторное добавление стандартного варианта не дублирует старую строку", async () => {
  useCart.setState({
    lines: [{ productId: 101, quantity: 1, selected: true }],
  });
  const [product] = queryCatalog({ ids: [101] }).items;
  render(<InteractiveProductCard product={product!} />);
  await userEvent.click(screen.getByRole("button", { name: /добавить ещё/ }));
  expect(useCart.getState().lines).toHaveLength(1);
  expect(useCart.getState().lines[0]?.quantity).toBe(2);
});

it("не позволяет превысить остаток из выдачи", async () => {
  useCart.setState({ lines: [] });
  render(<InteractiveProductCard product={{ ...jacket, stockCount: 1 }} />);
  const add = screen.getByRole("button", { name: /Добавить «Куртка/ });
  await userEvent.click(add);
  await userEvent.click(add);
  expect(useCart.getState().lines[0]?.quantity).toBe(1);
  expect(add).toBeDisabled();
});

it("открывает старую корзину с доступным вариантом и сохраняет количество и выбор", async () => {
  localStorage.setItem(
    "speclegion:cart",
    JSON.stringify({
      version: 1,
      state: { lines: [{ productId: 101, quantity: 3, selected: false }] },
    }),
  );
  await useCart.persist.rehydrate();
  get.mockResolvedValue({ data: queryCatalog({ ids: [101] }) });
  renderCart();
  expect(await screen.findByText(/^Размер: 40/)).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: /Количество/ })).toHaveValue("3");
  expect(screen.getByRole("checkbox", { name: /Оплатить/ })).not.toBeChecked();
});
