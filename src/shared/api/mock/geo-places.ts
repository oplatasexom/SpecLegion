import type { GeocodeKind, GeocodePlace } from "@/shared/api/types";

type PlaceDef = {
  id: string;
  name: string;
  city: string;
  kind: GeocodeKind;
  lat: number;
  lon: number;
};

const ROSTOV = "Ростов-на-Дону";

const DEFS: PlaceDef[] = [
  { id: "rostov", name: "", city: ROSTOV, kind: "city", lat: 47.2225, lon: 39.7189 },
  { id: "bataysk", name: "", city: "Батайск", kind: "city", lat: 47.1389, lon: 39.7519 },
  { id: "aksay", name: "", city: "Аксай", kind: "city", lat: 47.2686, lon: 39.8664 },
  { id: "taganrog", name: "", city: "Таганрог", kind: "city", lat: 47.2362, lon: 38.8969 },
  {
    id: "novocherkassk",
    name: "",
    city: "Новочеркасск",
    kind: "city",
    lat: 47.4222,
    lon: 40.0939,
  },
  { id: "azov", name: "", city: "Азов", kind: "city", lat: 47.1122, lon: 39.4233 },
  { id: "shakhty", name: "", city: "Шахты", kind: "city", lat: 47.7085, lon: 40.2158 },
  {
    id: "novoshakhtinsk",
    name: "",
    city: "Новошахтинск",
    kind: "city",
    lat: 47.7572,
    lon: 39.9344,
  },
  {
    id: "volgodonsk",
    name: "",
    city: "Волгодонск",
    kind: "city",
    lat: 47.5167,
    lon: 42.15,
  },
  {
    id: "kamensk",
    name: "",
    city: "Каменск-Шахтинский",
    kind: "city",
    lat: 48.3167,
    lon: 40.2667,
  },
  { id: "salsk", name: "", city: "Сальск", kind: "city", lat: 46.4783, lon: 41.5406 },
  { id: "gukovo", name: "", city: "Гуково", kind: "city", lat: 48.05, lon: 39.9333 },
  {
    id: "zernograd",
    name: "",
    city: "Зерноград",
    kind: "city",
    lat: 46.85,
    lon: 40.3167,
  },

  {
    id: "rnd-severnyy",
    name: "Северный жилой массив",
    city: ROSTOV,
    kind: "district",
    lat: 47.2755,
    lon: 39.7355,
  },
  {
    id: "rnd-zapadnyy",
    name: "Западный жилой массив",
    city: ROSTOV,
    kind: "district",
    lat: 47.2405,
    lon: 39.6395,
  },
  {
    id: "rnd-tsentr",
    name: "Центр",
    city: ROSTOV,
    kind: "district",
    lat: 47.2225,
    lon: 39.7189,
  },
  {
    id: "rnd-nakhichevan",
    name: "Нахичевань",
    city: ROSTOV,
    kind: "district",
    lat: 47.2205,
    lon: 39.765,
  },
  {
    id: "rnd-aleksandrovka",
    name: "Александровка",
    city: ROSTOV,
    kind: "district",
    lat: 47.227,
    lon: 39.809,
  },
  {
    id: "rnd-chkalovskiy",
    name: "Чкаловский",
    city: ROSTOV,
    kind: "district",
    lat: 47.251,
    lon: 39.79,
  },
  {
    id: "rnd-voenved",
    name: "Военвед",
    city: ROSTOV,
    kind: "district",
    lat: 47.262,
    lon: 39.696,
  },
  {
    id: "rnd-temernik",
    name: "Темерник",
    city: ROSTOV,
    kind: "district",
    lat: 47.256,
    lon: 39.687,
  },
  {
    id: "rnd-leventsovskiy",
    name: "Левенцовский",
    city: ROSTOV,
    kind: "district",
    lat: 47.247,
    lon: 39.61,
  },
  {
    id: "rnd-suvorovskiy",
    name: "Суворовский",
    city: ROSTOV,
    kind: "district",
    lat: 47.307,
    lon: 39.796,
  },
  {
    id: "rnd-selmash",
    name: "Сельмаш",
    city: ROSTOV,
    kind: "district",
    lat: 47.244,
    lon: 39.777,
  },
  {
    id: "rnd-kamenka",
    name: "Каменка",
    city: ROSTOV,
    kind: "district",
    lat: 47.268,
    lon: 39.662,
  },

  {
    id: "rnd-nagibina",
    name: "пр. Михаила Нагибина",
    city: ROSTOV,
    kind: "street",
    lat: 47.2565,
    lon: 39.7185,
  },
  {
    id: "rnd-zorge",
    name: "ул. Зорге",
    city: ROSTOV,
    kind: "street",
    lat: 47.234,
    lon: 39.645,
  },
  {
    id: "rnd-bolshaya-sadovaya",
    name: "ул. Большая Садовая",
    city: ROSTOV,
    kind: "street",
    lat: 47.2225,
    lon: 39.712,
  },
  {
    id: "rnd-krasnoarmeyskaya",
    name: "ул. Красноармейская",
    city: ROSTOV,
    kind: "street",
    lat: 47.228,
    lon: 39.725,
  },
  {
    id: "rnd-obskiy",
    name: "пер. Обский",
    city: ROSTOV,
    kind: "street",
    lat: 47.2624,
    lon: 39.6836,
  },
  {
    id: "rnd-dovatora",
    name: "ул. Доватора",
    city: ROSTOV,
    kind: "street",
    lat: 47.257,
    lon: 39.672,
  },
  {
    id: "rnd-stachki",
    name: "пр. Стачки",
    city: ROSTOV,
    kind: "street",
    lat: 47.234,
    lon: 39.66,
  },
  {
    id: "rnd-voroshilovskiy",
    name: "пр. Ворошиловский",
    city: ROSTOV,
    kind: "street",
    lat: 47.227,
    lon: 39.716,
  },
  {
    id: "rnd-budennovskiy",
    name: "пр. Будённовский",
    city: ROSTOV,
    kind: "street",
    lat: 47.224,
    lon: 39.708,
  },
  {
    id: "rnd-tekucheva",
    name: "ул. Текучева",
    city: ROSTOV,
    kind: "street",
    lat: 47.235,
    lon: 39.728,
  },
  {
    id: "rnd-sholokhova",
    name: "пр. Шолохова",
    city: ROSTOV,
    kind: "street",
    lat: 47.245,
    lon: 39.77,
  },
  {
    id: "rnd-malinovskogo",
    name: "ул. Малиновского",
    city: ROSTOV,
    kind: "street",
    lat: 47.24,
    lon: 39.63,
  },
  {
    id: "rnd-kosmonavtov",
    name: "пр. Космонавтов",
    city: ROSTOV,
    kind: "street",
    lat: 47.268,
    lon: 39.725,
  },
  {
    id: "rnd-koroleva",
    name: "пр. Королёва",
    city: ROSTOV,
    kind: "street",
    lat: 47.279,
    lon: 39.735,
  },
  {
    id: "rnd-kashirskaya",
    name: "ул. Каширская",
    city: ROSTOV,
    kind: "street",
    lat: 47.25,
    lon: 39.77,
  },
  {
    id: "rnd-vavilova",
    name: "ул. Вавилова",
    city: ROSTOV,
    kind: "street",
    lat: 47.266,
    lon: 39.682,
  },
  {
    id: "rnd-sokolova",
    name: "пр. Соколова",
    city: ROSTOV,
    kind: "street",
    lat: 47.228,
    lon: 39.715,
  },
  {
    id: "rnd-pushkinskaya",
    name: "ул. Пушкинская",
    city: ROSTOV,
    kind: "street",
    lat: 47.227,
    lon: 39.718,
  },
  {
    id: "rnd-beregovaya",
    name: "ул. Береговая",
    city: ROSTOV,
    kind: "street",
    lat: 47.216,
    lon: 39.718,
  },
  {
    id: "rnd-siversa",
    name: "пр. Сиверса",
    city: ROSTOV,
    kind: "street",
    lat: 47.22,
    lon: 39.735,
  },
  {
    id: "rnd-portovaya",
    name: "ул. Портовая",
    city: ROSTOV,
    kind: "street",
    lat: 47.233,
    lon: 39.79,
  },
  {
    id: "rnd-orbitalnaya",
    name: "ул. Орбитальная",
    city: ROSTOV,
    kind: "street",
    lat: 47.283,
    lon: 39.736,
  },
  {
    id: "rnd-taganrogskaya",
    name: "ул. Таганрогская",
    city: ROSTOV,
    kind: "street",
    lat: 47.238,
    lon: 39.654,
  },
  {
    id: "rnd-zhukova",
    name: "пр. Маршала Жукова",
    city: ROSTOV,
    kind: "street",
    lat: 47.256,
    lon: 39.63,
  },
  {
    id: "rnd-40-letiya-pobedy",
    name: "пр. 40-летия Победы",
    city: ROSTOV,
    kind: "street",
    lat: 47.244,
    lon: 39.783,
  },
  {
    id: "rnd-sotsialisticheskaya",
    name: "ул. Социалистическая",
    city: ROSTOV,
    kind: "street",
    lat: 47.224,
    lon: 39.718,
  },
  {
    id: "rnd-chekhova",
    name: "пр. Чехова",
    city: ROSTOV,
    kind: "street",
    lat: 47.228,
    lon: 39.725,
  },

  {
    id: "bataysk-kuybysheva",
    name: "ул. Куйбышева",
    city: "Батайск",
    kind: "street",
    lat: 47.138,
    lon: 39.748,
  },
  {
    id: "bataysk-kirova",
    name: "ул. Кирова",
    city: "Батайск",
    kind: "street",
    lat: 47.14,
    lon: 39.742,
  },
  {
    id: "aksay-lenina",
    name: "пр. Ленина",
    city: "Аксай",
    kind: "street",
    lat: 47.268,
    lon: 39.866,
  },
  {
    id: "taganrog-moskatova",
    name: "ул. Москатова",
    city: "Таганрог",
    kind: "street",
    lat: 47.236,
    lon: 38.896,
  },
  {
    id: "taganrog-petrovskaya",
    name: "ул. Петровская",
    city: "Таганрог",
    kind: "street",
    lat: 47.214,
    lon: 38.921,
  },
  {
    id: "novocherkassk-platovskiy",
    name: "пр. Платовский",
    city: "Новочеркасск",
    kind: "street",
    lat: 47.42,
    lon: 40.093,
  },
  {
    id: "azov-moskovskaya",
    name: "ул. Московская",
    city: "Азов",
    kind: "street",
    lat: 47.112,
    lon: 39.423,
  },
];

const PREFIXES = new Set([
  "г",
  "ул",
  "улица",
  "пр",
  "просп",
  "проспект",
  "пер",
  "переулок",
  "б",
  "бул",
  "бульвар",
  "ш",
  "шоссе",
  "наб",
  "набережная",
  "пл",
  "площадь",
  "мкр",
  "микрорайон",
  "д",
  "дом",
]);

function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е");
}

function words(value: string): string[] {
  return normalize(value)
    .split(/[^a-zа-я0-9-]+/)
    .filter(Boolean)
    .filter((word) => !PREFIXES.has(word));
}

const KIND_ORDER: Record<GeocodeKind, number> = { city: 0, district: 1, street: 2 };

function labelOf(def: PlaceDef): string {
  return def.kind === "city" ? def.city : `${def.name}, ${def.city}`;
}

function toPlace(def: PlaceDef): GeocodePlace {
  return {
    id: def.id,
    label: labelOf(def),
    kind: def.kind,
    lat: def.lat,
    lon: def.lon,
  };
}

const index = DEFS.map((def) => ({
  def,
  nameWords: words(def.kind === "city" ? def.city : def.name),
  cityWords: words(def.city),
}));

type Entry = (typeof index)[number];

function score(entry: Entry, tokens: string[]): number | null {
  let total = 0;

  for (const token of tokens) {
    if (entry.nameWords.some((word) => word.startsWith(token))) {
      total += 3;
    } else if (entry.cityWords.some((word) => word.startsWith(token))) {
      total += 1;
    } else {
      return null;
    }
  }

  const head = entry.nameWords[0] ?? entry.cityWords[0];
  if (head?.startsWith(tokens[0]!)) total += 2;

  if (entry.def.kind === "city") total += 1;

  return total;
}

export function searchPlaces(query: string, limit = 5): GeocodePlace[] {
  const tokens = words(query);
  if (tokens.length === 0) return [];

  return index
    .map((entry) => ({ entry, value: score(entry, tokens) }))
    .filter((item): item is { entry: Entry; value: number } => item.value != null)
    .sort(
      (a, b) =>
        b.value - a.value ||
        KIND_ORDER[a.entry.def.kind] - KIND_ORDER[b.entry.def.kind] ||
        labelOf(a.entry.def).localeCompare(labelOf(b.entry.def), "ru"),
    )
    .slice(0, limit)
    .map((item) => toPlace(item.entry.def));
}
