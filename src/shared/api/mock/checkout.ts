import type {
  DeliveryMethod,
  DeliveryService,
  PaymentMethod,
  PickupPoint,
} from "@/shared/api/types";

export const DELIVERY_SERVICES: DeliveryService[] = [
  { code: "own", title: "Свой склад", note: "Отгрузка в день заказа, без комиссии" },
  { code: "cdek", title: "СДЭК", note: "Пункты выдачи и постаматы по всей России" },
  { code: "pochta", title: "Почта России", note: "Отделения по всей области" },
  { code: "yandex", title: "Яндекс Маркет", note: "Пункты выдачи и постаматы" },
  { code: "ozon", title: "Ozon", note: "Пункты выдачи рядом с домом" },
];

export const PICKUP_POINTS: PickupPoint[] = [
  {
    id: "obskiy",
    service: "own",
    title: "Склад на Обском",
    address: "г. Ростов-на-Дону, пер. Обский 122/1",
    landmark: "въезд со стороны Доватора, склад №3",
    workingHours: "пн–пт 9:00–18:00, сб 10:00–15:00",
    etaDays: 0,
    lat: 47.2624,
    lon: 39.6836,
    default: true,
  },
  {
    id: "cdek-sholohova",
    service: "cdek",
    title: "СДЭК на Шолохова",
    address: "г. Ростов-на-Дону, пр. Шолохова 31",
    landmark: "отдельный вход с торца здания",
    workingHours: "пн–пт 9:00–20:00, сб 10:00–16:00",
    etaDays: 1,
    lat: 47.2458,
    lon: 39.7412,
    default: false,
  },
  {
    id: "cdek-stachki",
    service: "cdek",
    title: "СДЭК на Стачки",
    address: "г. Ростов-на-Дону, пр. Стачки 25",
    landmark: "первый этаж жилого дома, вывеска с улицы",
    workingHours: "пн–пт 10:00–19:00, сб 10:00–15:00",
    etaDays: 1,
    lat: 47.2131,
    lon: 39.6534,
    default: false,
  },
  {
    id: "nagibina",
    service: "ozon",
    title: "Ozon на Нагибина",
    address: "г. Ростов-на-Дону, пр. Михаила Нагибина 32а",
    landmark: "ТЦ «Северный», вход с торца",
    workingHours: "ежедневно 10:00–20:00",
    etaDays: 1,
    lat: 47.257,
    lon: 39.718,
    default: false,
  },
  {
    id: "zorge",
    service: "ozon",
    title: "Ozon на Зорге",
    address: "г. Ростов-на-Дону, ул. Зорге 33",
    landmark: "вход со двора, первый этаж",
    workingHours: "ежедневно 9:00–21:00",
    etaDays: 1,
    lat: 47.234,
    lon: 39.645,
    default: false,
  },
  {
    id: "sadovaya",
    service: "yandex",
    title: "Яндекс Маркет на Большой Садовой",
    address: "г. Ростов-на-Дону, ул. Большая Садовая 71",
    landmark: "вход с улицы, вывеска над дверью",
    workingHours: "ежедневно 10:00–21:00",
    etaDays: 1,
    lat: 47.2225,
    lon: 39.712,
    default: false,
  },
  {
    id: "krasnoarmeyskaya",
    service: "pochta",
    title: "Почта России, отделение 344002",
    address: "г. Ростов-на-Дону, ул. Красноармейская 108",
    landmark: "окно выдачи посылок слева от входа",
    workingHours: "пн–пт 8:00–20:00, сб 9:00–18:00",
    etaDays: 2,
    lat: 47.228,
    lon: 39.725,
    default: false,
  },
  {
    id: "bataysk",
    service: "ozon",
    title: "Ozon в Батайске",
    address: "г. Батайск, ул. Куйбышева 148",
    landmark: "строительный рынок, павильон 12",
    workingHours: "пн–сб 9:00–19:00",
    etaDays: 2,
    lat: 47.138,
    lon: 39.748,
    default: false,
  },
  {
    id: "aksay",
    service: "pochta",
    title: "Почта России, отделение 346720",
    address: "г. Аксай, пр. Ленина 40",
    workingHours: "пн–пт 8:00–18:00",
    etaDays: 2,
    lat: 47.268,
    lon: 39.866,
    default: false,
  },
  {
    id: "taganrog",
    service: "yandex",
    title: "Яндекс Маркет в Таганроге",
    address: "г. Таганрог, ул. Москатова 27",
    landmark: "территория автобазы, ворота 2",
    workingHours: "пн–пт 9:00–18:00",
    etaDays: 3,
    lat: 47.236,
    lon: 38.896,
    default: false,
  },
];

export const COURIER = {
  code: "courier",
  title: "Курьером",
  note: "По Ростову-на-Дону и области, в день доставки согласуем время",
  price: { amount: 350, currency: "RUB", from: false },
  freeFrom: 15000,
  etaDays: 2,
  icon: "courier",
} satisfies DeliveryMethod;

export const DELIVERY_METHODS: DeliveryMethod[] = [
  {
    code: "pickup",
    title: "Самовывоз",
    note: "Из пункта выдачи или со склада — бесплатно",
    price: { amount: 0, currency: "RUB", from: false },
    etaDays: 1,
    icon: "pickup",
  },
  COURIER,
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    code: "card",
    title: "Картой онлайн",
    note: "Visa, Mastercard, МИР — оплата на сайте",
    requiresPostpaid: false,
  },
  {
    code: "sbp",
    title: "СБП",
    note: "По QR-коду из приложения банка",
    requiresPostpaid: false,
  },
  {
    code: "on-delivery",
    title: "При получении",
    note: "Наличными или картой в пункте выдачи",
    requiresPostpaid: true,
  },
  {
    code: "invoice",
    title: "Счёт для юрлица",
    note: "Выставим счёт с НДС, отгрузка после оплаты",
    requiresPostpaid: false,
  },
];

export function findPickupPoint(id: string | null | undefined): PickupPoint | null {
  if (!id) return null;
  return PICKUP_POINTS.find((point) => point.id === id) ?? null;
}

export function findDeliveryMethod(code: string): DeliveryMethod {
  return (
    DELIVERY_METHODS.find((method) => method.code === code) ?? DELIVERY_METHODS[0]!
  );
}

export function findPaymentMethod(code: string): PaymentMethod {
  return PAYMENT_METHODS.find((method) => method.code === code) ?? PAYMENT_METHODS[0]!;
}
