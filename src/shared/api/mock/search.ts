const SYNONYMS: Record<string, string[]> = {
  незамерзайк: ["незамерзающ", "омывающ", "омыват", "стеклоомыват"],
  омывайк: ["незамерзающ", "омывающ", "омыват", "стеклоомыват"],
  антифриз: ["незамерзающ"],
  спецовк: ["костюм", "халат"],
  роб: ["костюм"],
  жилетк: ["жилет"],
  берц: ["ботинк", "сапог"],
  сапожк: ["сапог"],
  реагент: ["сол", "противогололедн"],
  противогололедк: ["сол", "противогололедн"],
  шлем: ["каск"],
  спецодежд: ["костюм", "куртк", "брюк", "полукомбинезон", "халат", "жилет"],
  спецобув: ["ботинк", "сапог", "кроссовк"],
  сиз: ["каск", "очк", "респиратор", "наушник", "перчатк"],
  маск: ["респиратор", "полумаск"],
  наколенник: ["защит"],
  запчаст: ["мост", "фильтр", "ремкомплект"],
};

const ENDINGS = [
  "ами",
  "ями",
  "ого",
  "его",
  "ому",
  "ему",
  "ыми",
  "ими",
  "ах",
  "ях",
  "ов",
  "ев",
  "ый",
  "ий",
  "ая",
  "яя",
  "ое",
  "ее",
  "ые",
  "ие",
  "ой",
  "ей",
  "ом",
  "ем",
  "ам",
  "ям",
  "ую",
  "юю",
  "а",
  "я",
  "ы",
  "и",
  "о",
  "е",
  "у",
  "ю",
  "ь",
  "й",
];

const MIN_STEM = 4;

function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е");
}

function tokenize(value: string): string[] {
  return normalize(value)
    .split(/[^a-zа-я0-9]+/)
    .filter(Boolean);
}

export function stem(word: string): string {
  if (/\d/.test(word) || word.length <= MIN_STEM) return word;

  for (const ending of ENDINGS) {
    if (word.endsWith(ending) && word.length - ending.length >= MIN_STEM) {
      return word.slice(0, -ending.length);
    }
  }

  return word;
}

const index = new Map<string, string[]>();

function stems(haystack: string): string[] {
  const cached = index.get(haystack);
  if (cached) return cached;

  const words = tokenize(haystack).map(stem);
  index.set(haystack, words);
  return words;
}

export function matchesQuery(haystack: string, query: string): boolean {
  const tokens = tokenize(query).map(stem);
  if (tokens.length === 0) return true;

  const words = stems(haystack);

  return tokens.every((token) => {
    const variants = [token, ...(SYNONYMS[token] ?? [])];
    return variants.some((variant) => words.some((word) => word.startsWith(variant)));
  });
}
