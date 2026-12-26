import type { BadgeKind } from "@/shared/api/types";

import { curatedProducts } from "./curated-products";
import {
  AVAILABILITY,
  BRANDS,
  articleOf,
  badges,
  familyOf,
  isPostpaid,
  slugify,
  stockCountOf,
  stockNoteOf,
  weightOf,
} from "./dictionaries";
import type { MockProduct } from "./types";

type TypeDef = {
  value: string;
  label: string;
  price: [number, number];
  titles: string[];
};

const TYPES: TypeDef[] = [
  {
    value: "bandana",
    label: "Бандана",
    price: [190, 640],
    titles: [
      "Бандана рабочая {model}, хлопок",
      "Бандана {model} с логотипом, размер универсальный",
    ],
  },
  {
    value: "bahily",
    label: "Бахилы",
    price: [590, 1490],
    titles: [
      "Бахилы высокие {model}, ПВХ",
      "Бахилы одноразовые {model}, упаковка 100 пар",
    ],
  },
  {
    value: "belyo",
    label: "Бельё",
    price: [890, 3200],
    titles: ["Бельё термо {model}, комплект", "Бельё нательное {model}, хлопок"],
  },
  {
    value: "bluza",
    label: "Блуза",
    price: [1290, 3900],
    titles: [
      "Блуза рабочая {model} (тк.Смесовая,210), {color}",
      "Блуза медицинская {model}, {color}",
    ],
  },
  {
    value: "bryuki",
    label: "Брюки",
    price: [1690, 5400],
    titles: [
      "Брюки рабочие {model} (тк.Смесовая,210), {color}",
      "Брюки утеплённые {model} (тк.Оксфорд), {color}",
    ],
  },
  {
    value: "galstuk",
    label: "Галстук",
    price: [290, 890],
    titles: ["Галстук форменный {model}, {color}", "Галстук на резинке {model}"],
  },
  {
    value: "golovnoy-ubor",
    label: "Головной убор",
    price: [390, 1900],
    titles: ["Шапка утеплённая {model}, флис", "Кепка рабочая {model}, {color}"],
  },
  {
    value: "dzhemper",
    label: "Джемпер",
    price: [1490, 4300],
    titles: ["Джемпер флисовый {model}, {color}", "Джемпер рабочий {model}, вязаный"],
  },
  {
    value: "zhilet",
    label: "Жилет",
    price: [990, 4800],
    titles: [
      "Жилет сигнальный {model}, {color}",
      "Жилет утеплённый {model} (тк.Оксфорд), {color}",
    ],
  },
  {
    value: "kombinezon",
    label: "Комбинезон",
    price: [2900, 11400],
    titles: [
      "Комбинезон рабочий {model} (тк.Смесовая,210), {color}",
      "Комбинезон защитный {model}, одноразовый",
    ],
  },
  {
    value: "kostyum",
    label: "Костюм",
    price: [3200, 18900],
    titles: [
      "Костюм зимний {model} (тк.Смесовая,210) брюки, {color}",
      "Костюм летний {model} (тк.Смесовая,210) брюки, {color}",
      "Костюм рабочий {model} (тк.Оксфорд) полукомбинезон, {color}",
    ],
  },
  {
    value: "kurtka",
    label: "Куртка",
    price: [2400, 12600],
    titles: [
      "Куртка утеплённая {model} (тк.Оксфорд), {color}",
      "Куртка рабочая {model} (тк.Смесовая,210), {color}",
    ],
  },
  {
    value: "polukombinezon",
    label: "Полукомбинезон",
    price: [2100, 8900],
    titles: [
      "Полукомбинезон зимний {model} (тк.Смесовая,210), {color}",
      "Полукомбинезон рабочий {model} (тк.Оксфорд), {color}",
    ],
  },
  {
    value: "halat",
    label: "Халат",
    price: [1190, 4200],
    titles: [
      "Халат рабочий {model} (тк.Смесовая,210), {color}",
      "Халат медицинский {model}, {color}",
    ],
  },
  {
    value: "sapogi",
    label: "Сапоги",
    price: [2400, 9800],
    titles: [
      "Сапоги защитные утеплённые {model} на ПУ/ПУ подошве с металлическим подноском",
      "Сапоги кирзовые {model} на резиновой подошве",
    ],
  },
  {
    value: "botinki",
    label: "Ботинки",
    price: [2200, 11200],
    titles: [
      "Ботинки рабочие {model} с металлическим подноском, натуральная кожа",
      "Ботинки утеплённые {model} на ПУ подошве",
    ],
  },
  {
    value: "krossovki",
    label: "Кроссовки",
    price: [1900, 7400],
    titles: [
      "Кроссовки рабочие {model}, композитный подносок",
      "Кроссовки лёгкие {model}, сетка",
    ],
  },
  {
    value: "kaska",
    label: "Каска",
    price: [590, 2900],
    titles: [
      "Каска защитная {model}, {color}",
      "Каска строительная {model} с храповиком",
    ],
  },
  {
    value: "ochki",
    label: "Очки",
    price: [290, 2400],
    titles: [
      "Очки защитные открытые {model}",
      "Очки закрытые {model} с непрямой вентиляцией",
    ],
  },
  {
    value: "respirator",
    label: "Респиратор",
    price: [190, 1900],
    titles: [
      "Респиратор {model} FFP2, упаковка 20 шт",
      "Полумаска {model} со сменными фильтрами",
    ],
  },
  {
    value: "naushniki",
    label: "Наушники",
    price: [690, 4200],
    titles: [
      "Наушники противошумные {model}",
      "Вкладыши противошумные {model}, 50 пар",
    ],
  },
  {
    value: "perchatki",
    label: "Перчатки",
    price: [90, 1800],
    titles: [
      "Перчатки {model} с латексным покрытием",
      "Перчатки {model} с защитой от механических воздействий",
    ],
  },
  {
    value: "kragi",
    label: "Краги",
    price: [290, 2200],
    titles: ["Краги спилковые {model}, сварочные", "Краги {model} с усилением ладони"],
  },
  {
    value: "ognetushitel",
    label: "Огнетушитель",
    price: [890, 9400],
    titles: ["Огнетушитель порошковый {model}", "Огнетушитель углекислотный {model}"],
  },
  {
    value: "pozharnyy-shkaf",
    label: "Пожарный шкаф",
    price: [3900, 16800],
    titles: ["Шкаф пожарный {model}, навесной", "Щит пожарный {model} в сборе"],
  },
  {
    value: "rukav",
    label: "Пожарный рукав",
    price: [1400, 7900],
    titles: ["Рукав пожарный {model}, 20 м", "Рукав напорный {model} с головками"],
  },
  {
    value: "himiya",
    label: "Бытовая химия",
    price: [190, 2400],
    titles: ["Средство чистящее {model}, 5 л", "Мыло жидкое {model}, 5 л"],
  },
  {
    value: "avtohimiya",
    label: "Автохимия",
    price: [190, 2900],
    titles: [
      "Жидкость незамерзающая {model} −30 °C, 5 л",
      "Очиститель стёкол {model}, 1 л",
    ],
  },
  {
    value: "protivogololednye",
    label: "Противогололёдные материалы",
    price: [390, 12400],
    titles: ["Соль техническая {model}, мешок 25 кг", "Реагент {model}, МКР 1000 кг"],
  },
  {
    value: "inventar",
    label: "Хозинвентарь",
    price: [290, 4900],
    titles: ["Тележка уборочная {model}", "Швабра профессиональная {model}"],
  },
  {
    value: "upakovka",
    label: "Упаковка",
    price: [190, 3200],
    titles: ["Плёнка стрейч {model}, 2 кг", "Мешки для мусора {model}, 120 л"],
  },
  {
    value: "shurupovert",
    label: "Шуруповёрт",
    price: [2900, 17400],
    titles: ["Шуруповёрт аккумуляторный {model}", "Дрель-шуруповёрт {model}, кейс"],
  },
  {
    value: "pila",
    label: "Пила",
    price: [3400, 18900],
    titles: ["Пила цепная {model}", "Пила дисковая {model}, 1400 Вт"],
  },
  {
    value: "perforator",
    label: "Перфоратор",
    price: [4200, 18900],
    titles: ["Перфоратор {model}, SDS-plus", "Перфоратор аккумуляторный {model}"],
  },
  {
    value: "truba",
    label: "Трубы",
    price: [390, 8900],
    titles: ["Труба профильная {model}, 6 м", "Труба ПНД {model}, бухта 100 м"],
  },
  {
    value: "kamen",
    label: "Камень",
    price: [590, 6400],
    titles: ["Камень бортовой {model}", "Плитка тротуарная {model}, м²"],
  },
  {
    value: "osveshchenie",
    label: "Освещение",
    price: [590, 9400],
    titles: ["Прожектор светодиодный {model}", "Светильник промышленный {model}"],
  },
  {
    value: "zapchast",
    label: "Запчасти",
    price: [390, 18900],
    titles: ["Фильтр масляный {model}", "Ремкомплект гидроцилиндра {model}"],
  },
  {
    value: "znak",
    label: "Знаки безопасности",
    price: [90, 1900],
    titles: ["Знак безопасности {model}, пластик", "Табличка {model}, 200×200 мм"],
  },
  {
    value: "aptechka",
    label: "Аптечка",
    price: [590, 4900],
    titles: ["Аптечка производственная {model}", "Аптечка автомобильная {model}"],
  },
  {
    value: "stellazh",
    label: "Стеллаж",
    price: [2900, 18900],
    titles: ["Стеллаж грузовой {model}", "Верстак слесарный {model}"],
  },
  {
    value: "urna",
    label: "Урны и скамейки",
    price: [1900, 14200],
    titles: ["Урна уличная {model}", "Скамейка парковая {model}"],
  },
];

const TYPE_BY_VALUE = new Map(TYPES.map((type) => [type.value, type]));

export function typeLabel(value: string): string {
  return TYPE_BY_VALUE.get(value)?.label ?? value;
}

const CATEGORIES: { slug: string; count: number; types: string[] }[] = [
  {
    slug: "spetsodezhda",
    count: 168,
    types: [
      "bandana",
      "bahily",
      "belyo",
      "bluza",
      "bryuki",
      "galstuk",
      "golovnoy-ubor",
      "dzhemper",
      "zhilet",
      "kombinezon",
      "kostyum",
      "kurtka",
      "polukombinezon",
      "halat",
    ],
  },
  { slug: "spetsobuv", count: 96, types: ["sapogi", "botinki", "krossovki"] },
  {
    slug: "sredstva-zashchity",
    count: 72,
    types: ["kaska", "ochki", "respirator", "naushniki"],
  },
  { slug: "zashchita-ruk", count: 60, types: ["perchatki", "kragi"] },
  {
    slug: "pozharnoe-oborudovanie",
    count: 48,
    types: ["ognetushitel", "pozharnyy-shkaf", "rukav"],
  },
  {
    slug: "hoztovary",
    count: 45,
    types: ["himiya", "avtohimiya", "inventar", "upakovka"],
  },
  { slug: "instrumenty", count: 42, types: ["shurupovert", "pila", "perforator"] },
  { slug: "stroymaterialy", count: 36, types: ["truba", "kamen", "osveshchenie"] },
  { slug: "zapchasti", count: 30, types: ["zapchast"] },
  { slug: "ohrana-truda", count: 24, types: ["znak", "aptechka"] },
  { slug: "oborudovanie", count: 21, types: ["stellazh"] },
  {
    slug: "blagoustroystvo",
    count: 18,
    types: ["urna", "osveshchenie", "protivogololednye"],
  },
];

const MODELS = [
  "Труженик-Ультра",
  "Фаворит-1",
  "Бригадир",
  "Стандарт",
  "Мастер",
  "Профи",
  "Сириус",
  "Легион",
  "Гранит",
  "Форвард",
  "Атлант",
  "Ветеран",
];

const COLORS = [
  "т.серый/красный",
  "т.серый/св.серый",
  "т.синий/василёк",
  "василёк/серый",
  "чёрный/оранжевый",
  "хаки",
];

const SUBCATEGORIES: Record<string, string[]> = {
  spetsodezhda: [
    "zimnyaya",
    "letnyaya",
    "zashchitnaya",
    "dlya-rybalki",
    "dlya-ohrannyh-struktur",
    "ohoty",
    "turizma",
    "dlya-mediciny",
    "dlya-sfery-uslug",
    "golovnye-ubory",
  ],
  spetsobuv: [
    "zima-leto",
    "vlagozashchitnaya",
    "dlya-ohrannyh-struktur",
    "medicinskaya",
    "teplostoykaya",
    "esd",
  ],
  "sredstva-zashchity": [
    "zashchita-golovy",
    "organov-sluha",
    "lica-i-organov-zreniya",
    "prochie-sredstva-zashchity",
  ],
  "zashchita-ruk": [
    "perchatki-odnorazovye",
    "mehanicheskih-vozdeystviy",
    "povyshennyh-temperatur",
    "himicheskih-vozdeystviy",
    "prochnaya-zashchita",
  ],
  "pozharnoe-oborudovanie": [
    "ognetushiteli",
    "pozharnye-rukava",
    "ohranno-pozharnaya-signalizaciya",
    "shkafy",
    "shchity",
    "yashchiki-dlya-peska",
    "prochee-oborudovanie",
  ],
  hoztovary: [
    "bytovaya-himiya",
    "upakovochnye-materialy",
    "rashodnye-materialy-dlya-instrumenta",
    "hozinventar",
    "prochee",
  ],
  instrumenty: [
    "shurupoverty",
    "pily",
    "kompressory",
    "perforatory",
    "drugie-instrumenty",
  ],
  stroymaterialy: [
    "zhbi-izdeliya",
    "kamen",
    "truby",
    "osveshchenie",
    "drugie-materialy",
  ],
};

function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: readonly T[], random: number): T {
  return items[Math.floor(random * items.length) % items.length]!;
}

function buildCatalog(): MockProduct[] {
  const products: MockProduct[] = [];
  let id = 1000;

  for (const category of CATEGORIES) {
    const random = seeded(category.slug.length * 7919 + category.count);

    for (let index = 0; index < category.count; index += 1) {
      const type = TYPE_BY_VALUE.get(category.types[index % category.types.length]!)!;
      const brand = pick(BRANDS, random());
      const model = pick(MODELS, random());
      const color = pick(COLORS, random());
      const availability = pick(AVAILABILITY, random());

      const [floor, ceiling] = type.price;
      const amount = Math.round((floor + random() * (ceiling - floor)) / 10) * 10;
      const discounted = random() < 0.38;
      const isNew = random() < 0.14;
      const isHit = random() < 0.4;

      id += 1;
      const subcategory = SUBCATEGORIES[category.slug]
        ? pick(SUBCATEGORIES[category.slug]!, random())
        : null;

      const kinds: BadgeKind[] = [];
      if (isHit) kinds.push("hit");
      if (random() < 0.55) kinds.push("recommended");
      if (discounted) kinds.push("sale");
      if (isNew) kinds.push("new");

      const title = pick(type.titles, random())
        .replace("{model}", model)
        .replace("{color}", color);

      const inStock = availability.value !== "expected";
      const weight = weightOf(type.value);
      const stockCount = stockCountOf(availability.value, id);

      products.push({
        id,
        slug: `${type.value}-${slugify(model)}-${id}`,
        title,
        article: articleOf(id),
        categorySlug: category.slug,
        price: { amount, currency: "RUB", from: false },
        oldPrice: discounted
          ? {
              amount: Math.round((amount * 1.18) / 10) * 10,
              currency: "RUB",
              from: false,
            }
          : null,
        unit: familyOf(category.slug) === "shoes" ? "пара" : "шт",
        rating: {
          value: Math.round((4 + random()) * 10) / 10,
          count: 12 + Math.floor(random() * 190),
        },
        badges: badges(...kinds),
        stockLabel: stockNoteOf(availability.value, stockCount),
        images:
          index % 2 === 0
            ? ["/mock/products/item1.png", "/mock/products/item2.png"]
            : ["/mock/products/item2.png", "/mock/products/item1.png"],
        inStock,
        weight,
        stockCount,
        postpaid: isPostpaid({ inStock, weight, amount }),
        brand: brand.value,
        type: type.value,
        availability: availability.value,
        popularity: Math.floor(random() * 800),
        addedAt: isNew ? 900 + Math.floor(random() * 50) : Math.floor(random() * 900),
        subcategory,
      });
    }
  }

  return products;
}

export const catalog: MockProduct[] = [...curatedProducts, ...buildCatalog()];

const bySlug = new Map(catalog.map((product) => [product.slug, product]));
const byId = new Map(catalog.map((product) => [product.id, product]));

export function findBySlug(slug: string): MockProduct | undefined {
  return bySlug.get(slug);
}

export function findById(id: number): MockProduct | undefined {
  return byId.get(id);
}
