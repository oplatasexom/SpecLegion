import type { BadgeKind } from "@/shared/api/types";

import { certifications } from "./certifications";
import {
  articleOf,
  badges,
  isPostpaid,
  stockCountOf,
  stockNoteOf,
  weightOf,
} from "./dictionaries";
import type { BannerCopy, CuratedDetail, MockProduct } from "./types";
import { SHOE_SIZES, SUIT_SIZES, colors, heights, money, sizes } from "./variants";

type CuratedDef = {
  id: number;
  slug: string;
  title: string;
  category: string;
  subcategory?: string;
  type: string;
  brand: string;
  price: number;
  oldPrice?: number;
  from?: boolean;
  unit?: string;
  rating: [value: number, count: number];
  availability?: MockProduct["availability"];
  badges?: BadgeKind[];
  weight?: number;
  stockCount?: number;
  images: string[];
  popularity: number;
  addedAt?: number;
  detail: CuratedDetail;
  hero?: boolean;
  banner?: BannerCopy;
};

function curated(def: CuratedDef): MockProduct {
  const availability = def.availability ?? "in-stock";
  const inStock = availability !== "expected";
  const weight = def.weight ?? weightOf(def.type);
  const stockCount = def.stockCount ?? stockCountOf(availability, def.id);

  return {
    id: def.id,
    slug: def.slug,
    title: def.title,
    article: articleOf(def.id),
    categorySlug: def.category,
    price: { amount: def.price, currency: "RUB", from: def.from ?? false },
    oldPrice:
      def.oldPrice == null
        ? null
        : { amount: def.oldPrice, currency: "RUB", from: false },
    unit: def.unit ?? "шт",
    rating: { value: def.rating[0], count: def.rating[1] },
    badges: badges(...(def.badges ?? [])),
    stockLabel: stockNoteOf(availability, stockCount),
    images: def.images,
    inStock,
    weight,
    stockCount,
    postpaid: isPostpaid({ inStock, weight, amount: def.price }),

    brand: def.brand,
    type: def.type,
    availability,
    popularity: def.popularity,
    addedAt: def.addedAt ?? 950,
    subcategory: def.subcategory ?? null,
    detail: def.detail,
    hero: def.hero,
    banner: def.banner,
  };
}

export const curatedProducts: MockProduct[] = [
  curated({
    id: 101,
    slug: "sapogi-zashchitnye-uteplennye",
    title: "Сапоги защитные утеплённые на ПУ/ПУ подошве с металлическим подноском",
    category: "spetsobuv",
    subcategory: "zima-leto",
    type: "sapogi",
    brand: "gk-sirius",
    price: 5000,
    oldPrice: 5900,
    from: true,
    unit: "пара",
    rating: [4.9, 137],
    badges: ["hit", "recommended"],
    images: [
      "/mock/products/sapogi-zashchitnye-uteplennye.png",
      "/mock/products/item2.png",
      "/mock/products/item1.png",
    ],
    popularity: 999,
    hero: true,
    banner: {
      title: "Сапоги защитные утеплённые",
      subtitle: "на ПУ/ПУ подошве\nс металлическим подноском",
    },
    stockCount: 184,
    detail: {
      shortTitle: "Сапоги защитные утеплённые",
      subtitle: "на ПУ/ПУ подошве\nс металлическим подноском",
      certifications: certifications("leather", "tn", "mun200"),
      description: [
        "Утеплённые сапоги для работы на открытом воздухе и в неотапливаемых помещениях. Верх из натуральной юфти, подкладка из искусственного меха, двухслойная подошва ПУ/ПУ с глубоким протектором против скольжения.",
        "Металлический подносок держит удар 200 Дж и защищает пальцы от падающих предметов. Голенище с застёжкой-молнией и ремнём: сапог быстро надевается и не пропускает снег.",
      ],
      variants: [sizes(SHOE_SIZES, ["44"]), colors(["chernyy", "чёрный"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Материал верха", value: "Натуральная юфть" },
            { label: "Подкладка", value: "Искусственный мех" },
            { label: "Подошва", value: "Двухслойная ПУ/ПУ" },
            { label: "Метод крепления", value: "Литьевой" },
          ],
        },
        {
          title: "Защитные свойства",
          items: [{ label: "Температурный режим", value: "до −30 °C" }],
        },
      ],
    },
  }),

  curated({
    id: 102,
    slug: "botinki-uteplennye-mex",
    title: "Ботинки утеплённые Легион на ПУ/ТПУ подошве, натуральный мех",
    category: "spetsobuv",
    subcategory: "zima-leto",
    type: "botinki",
    brand: "gk-spetsobedinenie",
    price: 4290,
    oldPrice: 4990,
    from: true,
    unit: "пара",
    rating: [4.8, 94],
    badges: ["hit", "sale"],
    images: ["/mock/products/botinki-uteplennye-mex.png", "/mock/products/item1.png"],
    popularity: 970,
    hero: true,
    banner: {
      title: "Ботинки утеплённые Легион",
      subtitle: "натуральный мех\nна ПУ/ТПУ подошве",
    },
    stockCount: 96,
    detail: {
      shortTitle: "Ботинки утеплённые Легион",
      subtitle: "натуральный мех\nна ПУ/ТПУ подошве",
      certifications: certifications("miz", "shch20", "ns"),
      description: [
        "Зимние рабочие ботинки с высоким берцем и натуральным мехом внутри. Двухслойная подошва ПУ/ТПУ не дубеет на морозе и держит контакт с обледенелой поверхностью.",
        "Верх из водоотталкивающего нубука, усиленный носок и пятка. Подходит для складов, стройплощадок и открытых производственных участков.",
      ],
      variants: [sizes(SHOE_SIZES, ["40", "46"]), colors(["chernyy", "чёрный"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Материал верха", value: "Нубук с пропиткой" },
            { label: "Подкладка", value: "Натуральный мех" },
            { label: "Подошва", value: "ПУ/ТПУ, маслобензостойкая" },
            { label: "Метод крепления", value: "Литьевой" },
          ],
        },
        {
          title: "Защитные свойства",
          items: [{ label: "Температурный режим", value: "до −25 °C" }],
        },
      ],
    },
  }),

  curated({
    id: 103,
    slug: "botinki-rabochie-kozha",
    title: "Ботинки рабочие Гранит с металлическим подноском, натуральная кожа",
    category: "spetsobuv",
    subcategory: "vlagozashchitnaya",
    type: "botinki",
    brand: "fakel-spetsodezhda",
    price: 3690,
    from: true,
    unit: "пара",
    rating: [4.7, 68],
    badges: ["recommended"],
    images: ["/mock/products/botinki-rabochie-kozha.png", "/mock/products/item2.png"],
    popularity: 940,
    hero: true,
    banner: {
      title: "Ботинки рабочие Гранит",
      subtitle: "натуральная кожа\nс металлическим подноском",
    },
    stockCount: 143,
    detail: {
      shortTitle: "Ботинки рабочие Гранит",
      subtitle: "натуральная кожа\nс металлическим подноском",
      certifications: certifications("ns", "nm", "k20", "miz"),
      description: [
        "Всесезонные ботинки из натуральной кожи с металлическим подноском. Подошва стойка к нефтепродуктам, кислотам и щелочам концентрацией до 20 %.",
        "Держат форму после намокания, шнуровка с металлическими блочками не выгорает. Базовая модель для ремонтных бригад и автосервисов.",
      ],
      variants: [sizes(SHOE_SIZES), colors(["chernyy", "чёрный"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Материал верха", value: "Натуральная кожа" },
            { label: "Подкладка", value: "Текстиль" },
            { label: "Подошва", value: "ПУ/ТПУ" },
            { label: "Метод крепления", value: "Литьевой" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 104,
    slug: "kostyum-rabochiy-master-seryy",
    title: "Костюм рабочий Мастер (тк.Смесовая,210) куртка и брюки, т.серый/св.серый",
    category: "spetsodezhda",
    subcategory: "letnyaya",
    type: "kostyum",
    brand: "expert-spetsodezhda",
    price: 7450,
    oldPrice: 8900,
    from: true,
    rating: [4.7, 82],
    badges: ["recommended", "sale"],
    images: ["/mock/products/kostyum-rabochiy-seryy.png", "/mock/products/item1.png"],
    popularity: 985,
    hero: true,
    banner: {
      title: "Костюм рабочий Мастер",
      subtitle: "тк. Смесовая, 210\nт.серый/св.серый",
    },
    stockCount: 212,
    detail: {
      shortTitle: "Костюм рабочий Мастер",
      subtitle: "тк. Смесовая, 210\nт.серый/св.серый",
      certifications: certifications("miz"),
      description: [
        "Куртка и брюки из смесовой ткани плотностью 210 г/м²: держит форму, не мнётся и выдерживает промышленную стирку. Светоотражающие полосы на груди, спине и голени.",
        "Накладные карманы с клапанами, усиленные швы в местах нагрузки, регулировка низа рукава. Подходит под нанесение логотипа — у нас же можно заказать печать.",
      ],
      variants: [
        sizes(SUIT_SIZES, ["60-62"]),
        heights(),
        colors(["t-seryy", "т.серый/св.серый"], ["vasilek", "василёк/серый"]),
      ],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Ткань верха", value: "Смесовая, 210 г/м²" },
            { label: "Состав", value: "65 % полиэфир, 35 % хлопок" },
            { label: "Пропитка", value: "Водоотталкивающая" },
          ],
        },
        {
          title: "Комплектация",
          items: [
            { label: "Состав комплекта", value: "Куртка и брюки" },
            { label: "Световозвращающие элементы", value: "Есть" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 105,
    slug: "polukombinezon-zimniy-severyanin",
    title: "Полукомбинезон зимний Северянин (тк.Оксфорд) на утеплителе, т.синий",
    category: "spetsodezhda",
    subcategory: "zimnyaya",
    type: "polukombinezon",
    brand: "gk-sirius",
    price: 6890,
    from: true,
    rating: [4.8, 59],
    badges: ["hit"],
    images: ["/mock/products/polukombinezon-zimniy.png", "/mock/products/item2.png"],
    popularity: 960,
    hero: true,
    banner: {
      title: "Полукомбинезон зимний Северянин",
      subtitle: "тк. Оксфорд, утеплитель\nт.синий",
    },
    stockCount: 74,
    detail: {
      shortTitle: "Полукомбинезон зимний Северянин",
      subtitle: "тк. Оксфорд, утеплитель\nт.синий",
      certifications: certifications("miz", "tn"),
      description: [
        "Зимний полукомбинезон с утеплителем 200 г/м² и высокой спинкой: поясница закрыта даже при наклоне. Ткань Оксфорд не продувается и не боится мокрого снега.",
        "Регулируемые эластичные бретели, боковые молнии до бедра — надевается прямо на обувь. Светоотражающие полосы на голени.",
      ],
      variants: [sizes(SUIT_SIZES), heights(["182-188"]), colors(["t-siniy", "т.синий"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Ткань верха", value: "Оксфорд, 240 г/м²" },
            { label: "Утеплитель", value: "Синтепон, 200 г/м²" },
            { label: "Подкладка", value: "Полиэфир" },
          ],
        },
        {
          title: "Защитные свойства",
          items: [{ label: "Температурный режим", value: "до −30 °C" }],
        },
      ],
    },
  }),

  curated({
    id: 106,
    slug: "kostyum-zimniy-favorit-1",
    title: "Костюм зимний Фаворит-1 (тк.Смесовая,210) брюки, т.серый/св.серый",
    category: "spetsodezhda",
    subcategory: "zimnyaya",
    type: "kostyum",
    brand: "gk-spetsobedinenie",
    price: 9450,
    oldPrice: 11200,
    from: true,
    rating: [4.9, 143],
    badges: ["hit", "sale"],
    images: [
      "/mock/promo/kostyum-zimniy-favorit.png",
      "/mock/products/item1.png",
      "/mock/products/item2.png",
    ],
    popularity: 995,
    banner: {
      title: "Костюм зимний Фаворит-1",
      subtitle: "тк. Смесовая, 210\nт.серый/св.серый",
    },
    stockCount: 118,
    detail: {
      shortTitle: "Костюм зимний Фаворит-1",
      subtitle: "тк. Смесовая, 210\nт.серый/св.серый",
      certifications: certifications("tn", "miz"),
      description: [
        "Зимний костюм из смесовой ткани с утеплителем: куртка удлинённого кроя с капюшоном и брюки на бретелях. Рассчитан на четвёртый климатический пояс.",
        "Ветрозащитная планка на молнии, трикотажные манжеты внутри рукава, накладные карманы с клапанами. Один из самых заказываемых костюмов сезона.",
      ],
      variants: [sizes(SUIT_SIZES), heights(), colors(["t-seryy", "т.серый/св.серый"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Ткань верха", value: "Смесовая, 210 г/м²" },
            { label: "Утеплитель", value: "Синтепон, 250 г/м²" },
            { label: "Состав", value: "65 % полиэфир, 35 % хлопок" },
          ],
        },
        {
          title: "Комплектация",
          items: [
            { label: "Состав комплекта", value: "Куртка и брюки" },
            { label: "Капюшон", value: "Съёмный" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 107,
    slug: "kostyum-zimniy-truzhenik-ultra",
    title: "Костюм зимний Труженик-Ультра (тк.Смесовая,210) брюки, т.серый/красный",
    category: "spetsodezhda",
    subcategory: "zimnyaya",
    type: "kostyum",
    brand: "fakel-spetsodezhda",
    price: 8900,
    from: true,
    rating: [4.8, 117],
    badges: ["hit"],
    images: ["/mock/products/item1.png", "/mock/products/item2.png"],
    popularity: 990,
    banner: {
      title: "Костюм зимний Труженик-Ультра",
      subtitle: "тк. Смесовая, 210\nт.серый/красный",
    },
    stockCount: 87,
    detail: {
      shortTitle: "Костюм зимний Труженик-Ультра",
      subtitle: "тк. Смесовая, 210\nт.серый/красный",
      certifications: certifications("tn", "miz"),
      description: [
        "Костюм для зимних работ на улице: куртка с капюшоном и полукомбинезон с высокой спинкой. Контрастные красные вставки и световозвращающие полосы делают работника заметным в темноте.",
        "Утеплитель распределён по зонам: больше на спине и груди, меньше на рукавах — костюм греет, но не сковывает движения.",
      ],
      variants: [sizes(SUIT_SIZES, ["44-46"]), heights(), colors(["t-seryy", "т.серый/красный"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Ткань верха", value: "Смесовая, 210 г/м²" },
            { label: "Утеплитель", value: "Синтепон, 200 г/м²" },
            { label: "Состав", value: "65 % полиэфир, 35 % хлопок" },
          ],
        },
        {
          title: "Комплектация",
          items: [
            { label: "Состав комплекта", value: "Куртка и полукомбинезон" },
            { label: "Капюшон", value: "Втачной" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 108,
    slug: "kurtka-uteplennaya-brigadir",
    title: "Куртка утеплённая Бригадир (тк.Оксфорд), т.синий/василёк",
    category: "spetsodezhda",
    subcategory: "zimnyaya",
    type: "kurtka",
    brand: "expert-spetsodezhda",
    price: 5640,
    oldPrice: 6400,
    from: true,
    rating: [4.6, 47],
    badges: ["sale"],
    availability: "low",
    images: ["/mock/products/item2.png", "/mock/products/item1.png"],
    popularity: 880,
    stockCount: 11,
    detail: {
      subtitle: "тк. Оксфорд\nт.синий/василёк",
      certifications: certifications("tn"),
      description: [
        "Утеплённая куртка для межсезонья и мягкой зимы. Ткань Оксфорд с водоотталкивающей пропиткой, утеплитель 150 г/м².",
        "Капюшон убирается в воротник, низ регулируется шнуром. Носится и как самостоятельная куртка, и поверх костюма.",
      ],
      variants: [sizes(SUIT_SIZES, ["56-58", "60-62"]), heights(), colors(["t-siniy", "т.синий/василёк"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Ткань верха", value: "Оксфорд, 210 г/м²" },
            { label: "Утеплитель", value: "Синтепон, 150 г/м²" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 109,
    slug: "muzhskoy-bomber",
    title: "Бомбер мужской Форвард (тк.Оксфорд), чёрный/оранжевый",
    category: "spetsodezhda",
    subcategory: "dlya-sfery-uslug",
    type: "kurtka",
    brand: "gk-sirius",
    price: 4290,
    from: true,
    rating: [4.7, 38],
    badges: ["new"],
    images: ["/mock/promo/bomber.png", "/mock/products/item1.png"],
    popularity: 860,
    addedAt: 999,
    stockCount: 52,
    detail: {
      subtitle: "тк. Оксфорд\nчёрный/оранжевый",
      certifications: [],
      description: [
        "Лёгкий бомбер для сферы услуг и корпоративной формы: аккуратный крой, трикотажные манжеты и воротник-стойка.",
        "Ткань держит форму после стирки и хорошо принимает вышивку и шелкографию — логотип можно нанести у нас.",
      ],
      variants: [sizes(SUIT_SIZES), colors(["chernyy", "чёрный/оранжевый"])],
      specs: [
        {
          title: "Материалы",
          items: [
            { label: "Ткань верха", value: "Оксфорд, 210 г/м²" },
            { label: "Подкладка", value: "Полиэфир" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 110,
    slug: "most-zadniy-gazel-3302",
    title: "Мост задний в сборе для ГАЗель 3302 со ступицами и тормозными механизмами",
    category: "zapchasti",
    type: "zapchast",
    brand: "gk-spetsobedinenie",
    price: 17900,
    rating: [4.6, 21],
    badges: ["recommended"],
    images: ["/mock/products/most-gazel.png", "/mock/products/most-gazel-2.png"],
    popularity: 830,
    banner: {
      title: "Мост задний в сборе",
      subtitle: "для ГАЗель 3302\nсо ступицами и тормозами",
    },
    stockCount: 6,
    weight: 118,
    detail: {
      shortTitle: "Мост задний в сборе",
      subtitle: "для ГАЗель 3302\nсо ступицами и тормозами",
      certifications: [],
      description: [
        "Задний мост в сборе для ГАЗель 3302: редуктор, полуоси, ступицы и тормозные механизмы установлены, узел готов к монтажу.",
        "Передаточное число 5,125 — базовое для бортовых и цельнометаллических модификаций. Отгружаем со склада, доставка транспортной компанией по России.",
      ],
      specs: [
        {
          title: "Характеристики",
          items: [
            { label: "Применимость", value: "ГАЗель 3302, 2705" },
            { label: "Передаточное число", value: "5,125" },
            { label: "Комплектация", value: "Со ступицами и тормозами" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 111,
    slug: "nezamerzayka-30",
    title: "Жидкость незамерзающая −30 °C, канистра 5 л",
    category: "hoztovary",
    subcategory: "bytovaya-himiya",
    type: "avtohimiya",
    brand: "gk-sirius",
    price: 390,
    oldPrice: 450,
    from: true,
    rating: [4.8, 212],
    badges: ["hit", "sale"],
    images: ["/mock/products/nezamerzayka.png"],
    popularity: 950,
    banner: {
      title: "Жидкость незамерзающая",
      subtitle: "−30 °C, канистра 5 л\nбез резкого запаха",
    },
    stockCount: 640,
    detail: {
      shortTitle: "Жидкость незамерзающая −30 °C",
      subtitle: "−30 °C, канистра 5 л\nбез резкого запаха",
      certifications: [],
      description: [
        "Стеклоомывающая жидкость на изопропиловом спирте: не замерзает до −30 °C, не оставляет разводов и не мутнеет на морозе.",
        "Отдушка мягкая, без резкого запаха в салоне. Отпускаем от одной канистры, на объём от 20 штук действует складская цена.",
      ],
      variants: [
        {
          code: "volume",
          title: "Объём",
          options: [
            {
              value: "5",
              label: "5 л",
              available: true,
              price: money(390),
              oldPrice: money(450),
            },
            {
              value: "10",
              label: "10 л",
              productTitle: "Жидкость незамерзающая −30 °C, канистра 10 л",
              weight: null,
              available: true,
              price: money(690),
              oldPrice: money(790),
            },
          ],
        },
      ],
      specs: [
        {
          title: "Характеристики",
          items: [
            { label: "Температура замерзания", value: "−30 °C" },
            { label: "Объём", value: "5 л" },
            { label: "Основа", value: "Изопропиловый спирт" },
            { label: "Упаковка", value: "Канистра с ручкой" },
          ],
        },
      ],
    },
  }),

  curated({
    id: 112,
    slug: "sol-tehnicheskaya-mkr",
    title: "Соль техническая галит в МКР, 1000 кг",
    category: "blagoustroystvo",
    type: "protivogololednye",
    brand: "gk-spetsobedinenie",
    price: 8900,
    unit: "МКР",
    rating: [4.5, 34],
    badges: ["recommended"],
    images: ["/mock/products/sol-tehnicheskaya.png"],
    popularity: 810,
    banner: {
      title: "Соль техническая",
      subtitle: "галит, МКР 1000 кг\nотгрузка со склада",
    },
    stockCount: 42,
    weight: 1000,
    detail: {
      shortTitle: "Соль техническая",
      subtitle: "галит, МКР 1000 кг\nотгрузка со склада",
      certifications: [],
      description: [
        "Техническая соль (галит) помола №3 для обработки дорог, тротуаров и площадок. Работает до −15 °C, плавит наледь за 20–30 минут.",
        "Мягкий контейнер на 1000 кг со стропами — разгружается погрузчиком. Есть отгрузка навалом и фасовка по 25 кг.",
      ],
      specs: [
        {
          title: "Характеристики",
          items: [
            { label: "Тип", value: "Галит, помол №3" },
            { label: "Массовая доля NaCl", value: "не менее 97 %" },
            { label: "Рабочая температура", value: "до −15 °C" },
            { label: "Упаковка", value: "МКР 1000 кг" },
          ],
        },
      ],
    },
  }),
];
