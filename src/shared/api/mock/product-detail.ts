import type {
  Certification,
  CertificationCode,
  DeliveryOption,
  ProductDetail,
  SpecGroup,
} from "@/shared/api/types";
import { formatWeight, formatPrice } from "@/shared/lib/format";

import { COURIER } from "./checkout";
import { toSummary } from "./catalog-engine";
import { certifications, protectionMarks } from "./certifications";
import type { Family } from "./dictionaries";
import { brandTitle, familyOf } from "./dictionaries";
import { ratingOf, summaryOf } from "./reviews";
import type { MockProduct } from "./types";
import { variantsOf } from "./variants";

const DELIVERY: DeliveryOption[] = [
  {
    icon: "pickup",
    title: "Самовывоз сегодня",
    note: "г. Ростов-на-Дону, пер. Обский 122/1 — бесплатно",
  },
  {
    icon: "courier",
    title: "Доставка по городу",
    note: `${formatPrice(COURIER.price)}, бесплатно при заказе от ${formatPrice({ ...COURIER.price, amount: COURIER.freeFrom })}`,
  },
  {
    icon: "transport",
    title: "Доставка по России",
    note: "Транспортной компанией от 2 дней",
  },
  {
    icon: "invoice",
    title: "Оплата по счёту",
    note: "Для юридических лиц и ИП, с НДС и без",
  },
  {
    icon: "warranty",
    title: "Гарантия 12 месяцев",
    note: "Сертификаты и декларации соответствия",
  },
  {
    icon: "exchange",
    title: "Обмен размера",
    note: "14 дней, если вещь не была в работе",
  },
];

const PURPOSE: Record<Family, string> = {
  shoes: "рабочая обувь для ежедневной носки на производстве и складе",
  clothes: "спецодежда для производственных участков и выездных бригад",
  gear: "позиция для снабжения предприятий, автопарков и служб эксплуатации",
};

const DETAILS: Record<Family, string> = {
  shoes:
    "Колодка широкая, стелька съёмная — обувь легко просушить после смены. Подошва не скользит на мокром бетоне и не дубеет на морозе.",
  clothes:
    "Швы усилены в местах нагрузки, ткань выдерживает промышленную стирку и не теряет цвет. На комплект можно нанести логотип — печать и вышивку делаем сами.",
  gear: "Отгружаем со склада, закрывающие документы готовим в день заказа. На объём действует складская цена.",
};

function certificationsOf(product: MockProduct): Certification[] {
  if (product.detail) return product.detail.certifications;

  const family = familyOf(product.categorySlug);
  if (family === "gear") return [];

  const title = product.title.toLowerCase();
  const codes: CertificationCode[] = ["miz"];

  if (title.includes("кожа") || title.includes("кожан")) codes.push("leather");
  if (title.includes("утеплён") || title.includes("зимн")) codes.push("tn");
  if (title.includes("подноск")) codes.push("mun200");

  return certifications(...codes);
}

function descriptionOf(product: MockProduct): string[] {
  if (product.detail) return product.detail.description;

  const family = familyOf(product.categorySlug);
  return [
    `${product.title} — ${PURPOSE[family]}. Производитель — ${brandTitle(product.brand)}.`,
    DETAILS[family],
  ];
}

const MATERIALS: Record<Family, SpecGroup> = {
  shoes: {
    title: "Материалы",
    items: [
      { label: "Материал верха", value: "Натуральная кожа" },
      { label: "Подкладка", value: "Текстиль" },
      { label: "Подошва", value: "ПУ/ТПУ" },
      { label: "Метод крепления", value: "Литьевой" },
    ],
  },
  clothes: {
    title: "Материалы",
    items: [
      { label: "Ткань верха", value: "Смесовая, 210 г/м²" },
      { label: "Состав", value: "65 % полиэфир, 35 % хлопок" },
      { label: "Пропитка", value: "Водоотталкивающая" },
    ],
  },
  gear: {
    title: "Характеристики",
    items: [
      { label: "Состояние", value: "Новое" },
      { label: "Упаковка", value: "Заводская" },
    ],
  },
};

function mergeGroups(groups: SpecGroup[]): SpecGroup[] {
  const merged: SpecGroup[] = [];

  for (const group of groups) {
    if (group.items.length === 0) continue;
    const existing = merged.find((item) => item.title === group.title);
    if (existing) existing.items = [...existing.items, ...group.items];
    else merged.push({ title: group.title, items: [...group.items] });
  }

  return merged;
}

function specsOf(product: MockProduct, marks: Certification[]): SpecGroup[] {
  const family = familyOf(product.categorySlug);

  return mergeGroups([
    {
      title: "Основные",
      items: [
        { label: "Артикул", value: product.article },
        { label: "Производитель", value: brandTitle(product.brand) },
        { label: "Страна производства", value: "Россия" },
        { label: "Гарантия", value: "12 месяцев" },
        { label: "Единица измерения", value: product.unit },
        ...(product.weight != null
          ? [{ label: "Масса", value: formatWeight(product.weight) }]
          : []),
      ],
    },
    ...(product.detail?.specs ?? [MATERIALS[family]]),
    {
      title: "Защитные свойства",
      items:
        marks.length > 0
          ? [{ label: "Класс защиты", value: protectionMarks(marks) }]
          : [],
    },
  ]);
}

export function buildProductDetail(product: MockProduct): ProductDetail {
  const marks = certificationsOf(product);

  return {
    ...toSummary(product),
    shortTitle: product.detail?.shortTitle,
    subtitle: product.detail?.subtitle ?? "",
    subcategorySlug: product.subcategory,
    brand: { slug: product.brand, title: brandTitle(product.brand) },
    description: descriptionOf(product),
    certifications: marks,
    variants: variantsOf(product),
    specs: specsOf(product, marks),
    delivery: DELIVERY,
    rating: ratingOf(product),
    reviews: summaryOf(product),
  };
}
