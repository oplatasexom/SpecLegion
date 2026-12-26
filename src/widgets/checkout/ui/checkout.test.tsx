import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { useCart } from "@/features/cart/model/cart-store";
import { usePickupPoint } from "@/features/checkout/model/pickup-point-store";
import type {
  DeliveryMethod,
  DeliveryService,
  PaymentMethod,
  PickupPoint,
  Profile,
} from "@/shared/api/types";
import { makeProduct } from "@/shared/testing/product-factory";

import { Checkout } from "./checkout";

const get = vi.hoisted(() => vi.fn());
const post = vi.hoisted(() => vi.fn());
const push = vi.hoisted(() => vi.fn());

vi.mock("@/shared/api/catalog-client", () => ({
  catalogApi: { GET: get, POST: post },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

const boots = makeProduct({
  id: 101,
  title: "Сапоги защитные утеплённые",
  price: { amount: 5000, currency: "RUB", from: false },
  oldPrice: null,
  weight: 2.1,
  postpaid: true,
});

const axle = makeProduct({
  id: 110,
  title: "Мост задний в сборе",
  price: { amount: 17900, currency: "RUB", from: false },
  oldPrice: null,
  weight: 118,
  postpaid: false,
});

const pickupPoints: PickupPoint[] = [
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
  {
    id: "taganrog",
    service: "own",
    title: "Склад в Таганроге",
    address: "г. Таганрог, ул. Москатова 27",
    workingHours: "пн–пт 9:00–18:00",
    etaDays: 3,
    lat: 47.236,
    lon: 38.896,
    default: false,
  },
  {
    id: "nagibina",
    service: "ozon",
    title: "Ozon на Нагибина",
    address: "г. Ростов-на-Дону, пр. Михаила Нагибина 32а",
    workingHours: "ежедневно 10:00–20:00",
    etaDays: 1,
    lat: 47.257,
    lon: 39.718,
    default: false,
  },
];

const deliveryServices: DeliveryService[] = [
  { code: "own", title: "Свой склад", note: "Отгрузка в день заказа" },
  { code: "ozon", title: "Ozon", note: "Пункты выдачи рядом с домом" },
];

const deliveryMethods: DeliveryMethod[] = [
  {
    code: "pickup",
    title: "Самовывоз",
    note: "Из пункта выдачи — бесплатно",
    price: { amount: 0, currency: "RUB", from: false },
    etaDays: 1,
    icon: "pickup",
  },
  {
    code: "courier",
    title: "Курьером",
    note: "По Ростову-на-Дону",
    price: { amount: 350, currency: "RUB", from: false },
    freeFrom: 15000,
    etaDays: 2,
    icon: "courier",
  },
];

const paymentMethods: PaymentMethod[] = [
  { code: "card", title: "Картой онлайн", note: "МИР", requiresPostpaid: false },
  {
    code: "on-delivery",
    title: "При получении",
    note: "Наличными или картой",
    requiresPostpaid: true,
  },
];

const profile: Profile = {
  firstName: "Алексей",
  lastName: "Ковалёв",
  phone: "+7 (928) 613-40-05",
  phoneHref: "+79286134005",
};

function renderCheckout(onlyProductId?: number | string) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });

  return render(
    <QueryClientProvider client={client}>
      <Checkout
        pickupPoints={pickupPoints}
        deliveryServices={deliveryServices}
        deliveryMethods={deliveryMethods}
        paymentMethods={paymentMethods}
        profile={profile}
        onlyProductId={onlyProductId}
      />
    </QueryClientProvider>,
  );
}

function orderBody() {
  return post.mock.calls[0]![1].body;
}

beforeEach(() => {
  get.mockReset();
  post.mockReset();
  push.mockReset();
  localStorage.clear();

  usePickupPoint.setState({ pointId: null, hydrated: true });

  get.mockResolvedValue({
    data: { items: [boots, axle], page: 1, perPage: 2, total: 2, totalPages: 1 },
    error: undefined,
  });
  post.mockResolvedValue({ data: { id: "SL-260731-4501" }, error: undefined });

  useCart.setState({
    hydrated: true,
    lines: [
      { productId: 101, quantity: 2, selected: true },
      { productId: 110, quantity: 1, selected: false },
    ],
  });
});

describe("Оформление заказа", () => {
  it("берёт только отмеченные строки корзины", async () => {
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(screen.queryByText("Мост задний в сборе")).not.toBeInTheDocument();
  });

  it("по кнопке «Купить» берёт одну позицию, даже если она снята с оплаты", async () => {
    renderCheckout(110);
    await screen.findByText("Мост задний в сборе");

    expect(screen.queryByText("Сапоги защитные утеплённые")).not.toBeInTheDocument();
  });

  it("подставляет получателя из профиля", async () => {
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(screen.getByLabelText("Имя")).toHaveValue("Алексей");
    expect(screen.getByLabelText("Фамилия")).toHaveValue("Ковалёв");
    expect(screen.getByLabelText("Телефон")).toHaveValue("+7 (928) 613-40-05");
  });

  it("гасит оплату при получении, если хоть один товар без постоплаты", async () => {
    renderCheckout(110);
    await screen.findByText("Мост задний в сборе");

    const onDelivery = screen.getByRole("radio", { name: /При получении/ });
    expect(onDelivery).toBeDisabled();
    expect(
      screen.getByText("Недоступна: в заказе есть товар без постоплаты"),
    ).toBeInTheDocument();
  });

  it("оставляет оплату при получении, когда постоплату допускают все позиции", async () => {
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(screen.getByRole("radio", { name: /При получении/ })).toBeEnabled();
  });

  it("считает срок по выбранному пункту выдачи", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(screen.getByText("Заберите сегодня")).toBeInTheDocument();

    await user.click(screen.getByText("г. Таганрог, ул. Москатова 27"));
    expect(screen.getByText("Заберите через 3 дня")).toBeInTheDocument();
  });

  it("показывает пункты только выбранной службы", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    expect(screen.getByText("г. Таганрог, ул. Москатова 27")).toBeInTheDocument();
    expect(
      screen.queryByText("г. Ростов-на-Дону, пр. Михаила Нагибина 32а"),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Ozon/ }));

    expect(
      screen.getByText("г. Ростов-на-Дону, пр. Михаила Нагибина 32а"),
    ).toBeInTheDocument();
    expect(screen.queryByText("г. Таганрог, ул. Москатова 27")).not.toBeInTheDocument();
  });

  it("выбирает первый пункт службы при переключении, а не оставляет чужой", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: /Ozon/ }));
    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    expect(orderBody().pickupPointId).toBe("nagibina");
  });

  it("открывает карту со всеми пунктами, а не только текущей службы", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "На карте" }));

    const dialog = await screen.findByRole("dialog", {}, { timeout: 5000 });
    expect(
      within(dialog).getByRole("button", {
        name: "Выбрать: г. Ростов-на-Дону, пр. Михаила Нагибина 32а",
      }),
    ).toBeInTheDocument();
    expect(
      within(dialog).getByRole("button", {
        name: "Выбрать: г. Таганрог, ул. Москатова 27",
      }),
    ).toBeInTheDocument();
  });

  it("выбирает пункт с карты и закрывает её", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "На карте" }));
    const dialog = await screen.findByRole("dialog", {}, { timeout: 5000 });

    await user.click(
      within(dialog).getByRole("button", {
        name: "Выбрать: г. Ростов-на-Дону, пр. Михаила Нагибина 32а",
      }),
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Ozon/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("меняет срок и добавляет стоимость доставки при выборе курьера", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByText("Курьером"));

    expect(screen.getByText("Доставим послезавтра")).toBeInTheDocument();
    expect(screen.getByText(/10 350/)).toBeInTheDocument();
  });

  it("требует адрес, когда выбран курьер", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByText("Курьером"));
    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    expect(screen.getByText("Укажите адрес доставки")).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  it("не отправляет заказ с неполным телефоном", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    const phone = screen.getByLabelText("Телефон");
    await user.clear(phone);
    await user.type(phone, "9286");

    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    expect(screen.getByText("Номер из десяти цифр после +7")).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  it("снимает ошибку, как только поле поправили", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.clear(screen.getByLabelText("Имя"));
    await user.click(screen.getByRole("button", { name: "Оплатить" }));
    expect(screen.getByText("Укажите имя")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Имя"), "Иван");
    expect(screen.queryByText("Укажите имя")).not.toBeInTheDocument();
  });

  it("отправляет заказ и уводит на страницу заказа", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    expect(post).toHaveBeenCalledOnce();
    expect(orderBody()).toEqual({
      items: [{ productId: 101, quantity: 2 }],
      delivery: "pickup",
      pickupPointId: "obskiy",
      address: null,
      payment: "card",
      recipient: {
        firstName: "Алексей",
        lastName: "Ковалёв",
        phone: "+79286134005",
      },
      comment: null,
    });
    expect(push).toHaveBeenCalledWith("/account/orders/SL-260731-4501");
  });

  it("убирает из корзины оплаченное, но не остальное", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    expect(useCart.getState().lines.map((line) => line.productId)).toEqual([110]);
  });

  it("запоминает выбранный пункт выдачи на следующий заказ", async () => {
    const user = userEvent.setup();
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByText("г. Таганрог, ул. Москатова 27"));
    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    const stored = JSON.parse(localStorage.getItem("speclegion:pickup-point")!);
    expect(stored.state.pointId).toBe("taganrog");
  });

  it("показывает отказ бэкенда и не уводит со страницы", async () => {
    const user = userEvent.setup();
    post.mockResolvedValue({
      data: undefined,
      error: { message: "Оплата при получении недоступна для части товаров заказа" },
    });

    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    await user.click(screen.getByRole("button", { name: "Оплатить" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Оплата при получении недоступна",
    );
    expect(push).not.toHaveBeenCalled();
    expect(useCart.getState().lines).toHaveLength(2);
  });

  it("отправляет в каталог, когда оформлять нечего", async () => {
    useCart.setState({ hydrated: true, lines: [] });
    renderCheckout();

    expect(await screen.findByText("Оформлять пока нечего")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "В корзину" })).toHaveAttribute(
      "href",
      "/cart",
    );
  });

  it("показывает состав заказа с ценой за строку", async () => {
    renderCheckout();
    await screen.findByText("Сапоги защитные утеплённые");

    const line = screen.getByText("Сапоги защитные утеплённые").closest("li")!;
    expect(within(line).getByText(/2 ×/)).toBeInTheDocument();
    expect(within(line).getByText(/10 000/)).toBeInTheDocument();
  });
});

it("показывает бесплатную доставку при достижении порога", async () => {
  useCart.getState().setQuantity(101, 3);
  renderCheckout();
  await userEvent.click(await screen.findByText("Курьером"));
  expect(screen.getByText("К оплате").parentElement).toHaveTextContent("15 000 ₽");
  expect(screen.getByText("Доставка").parentElement).toHaveTextContent("бесплатно");
});

it("даёт повторить загрузку после обрыва связи", async () => {
  get.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  renderCheckout();
  await userEvent.click(
    await screen.findByRole("button", { name: /Попробовать ещё раз/ }),
  );
  expect(await screen.findByText(boots.title)).toBeInTheDocument();
});

it("разблокирует отправку без потери корзины после сетевой ошибки", async () => {
  post.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  renderCheckout();
  const pay = await screen.findByRole("button", { name: "Оплатить" });
  await userEvent.click(pay);
  expect(await screen.findByRole("alert")).toBeInTheDocument();
  expect(pay).toBeEnabled();
  expect(useCart.getState().lines).toHaveLength(2);
  await userEvent.click(pay);
  expect(push).toHaveBeenCalledOnce();
});

it("покупает только выбранную фасовку и оставляет вторую в корзине", async () => {
  const product = makeProduct({
    id: 111,
    title: "Канистра 5 л",
    price: { amount: 390, currency: "RUB", from: false },
    variants: [
      {
        code: "volume",
        title: "Объём",
        options: [
          {
            value: "5",
            label: "5 л",
            available: true,
            price: { amount: 390, currency: "RUB", from: false },
          },
          {
            value: "10",
            label: "10 л",
            available: true,
            price: { amount: 690, currency: "RUB", from: false },
          },
        ],
      },
    ],
  });
  get.mockResolvedValue({ data: { items: [product] } });
  useCart.setState({
    lines: ["volume=5", "volume=10"].map((variantId) => ({
      productId: 111,
      quantity: 1,
      variantId,
      selected: true,
    })),
  });
  renderCheckout("111:volume=10");
  expect((await screen.findByText("К оплате")).parentElement).toHaveTextContent(
    "690 ₽",
  );
  await userEvent.click(screen.getByRole("button", { name: "Оплатить" }));
  expect(orderBody().items).toEqual([
    { productId: 111, variantId: "volume=10", quantity: 1 },
  ]);
  expect(useCart.getState().lines.map((line) => line.variantId)).toEqual(["volume=5"]);
});
