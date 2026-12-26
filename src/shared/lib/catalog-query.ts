import type { CatalogQuery } from "@/shared/api/types";

const ROWS_PER_PAGE = 3;

const VIEW_COLUMNS = { "grid-3": 3, "grid-5": 5 } as const;

export type CatalogView = keyof typeof VIEW_COLUMNS;

export const DEFAULT_VIEW: CatalogView = "grid-5";

type CatalogSearchParams = Record<string, string | string[] | undefined>;

type Source = CatalogSearchParams | URLSearchParams;

const SORTS = ["popular", "price-asc", "price-desc", "rating", "new"] as const;
const AVAILABILITIES = ["any", "in-stock", "low", "expected"] as const;
const OFFERS = ["all", "hit", "recommended", "sale", "new"] as const;

const DEFAULT_SORT = "popular" satisfies (typeof SORTS)[number];

const FILTER_KEYS = [
  "q",
  "brand",
  "type",
  "availability",
  "offer",
  "priceMin",
  "priceMax",
  "sort",
  "view",
] as const;

function toSearchParams(source: Source): URLSearchParams {
  if (source instanceof URLSearchParams) return new URLSearchParams(source);

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(source)) {
    if (value == null) continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else {
      params.set(key, value);
    }
  }
  return params;
}

function readEnum<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
): T | undefined {
  const value = params.get(key);
  return value != null && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : undefined;
}

function readPositiveInt(params: URLSearchParams, key: string): number | undefined {
  const raw = params.get(key);
  if (raw == null || raw.trim() === "") return undefined;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? Math.trunc(value) : undefined;
}

export function parseView(source: Source): CatalogView {
  const view = toSearchParams(source).get("view");
  return view != null && view in VIEW_COLUMNS ? (view as CatalogView) : DEFAULT_VIEW;
}

export function columnsOf(view: CatalogView): number {
  return VIEW_COLUMNS[view];
}

export function perPageOf(view: CatalogView): number {
  return columnsOf(view) * ROWS_PER_PAGE;
}

export function parseCatalogQuery(
  source: Source,
  route: { category?: string; subcategory?: string } = {},
): CatalogQuery {
  const params = toSearchParams(source);
  const view = parseView(params);
  const category = route.category ?? params.get("category") ?? undefined;
  const subcategory = route.subcategory ?? params.get("subcategory") ?? undefined;

  const explicitPerPage = readPositiveInt(params, "perPage");
  const ids = params
    .getAll("ids")
    .flatMap((value) => value.split(","))
    .map((value) => Number(value))
    .filter((value) => Number.isInteger(value));

  const priceMin = readPositiveInt(params, "priceMin");
  const priceMax = readPositiveInt(params, "priceMax");
  const swapped = priceMin != null && priceMax != null && priceMin > priceMax;

  const brand = params.getAll("brand").filter(Boolean);
  const type = params.get("type")?.trim();
  const q = params.get("q")?.trim();

  return {
    ...(category ? { category } : {}),
    ...(subcategory ? { subcategory } : {}),
    ...(q ? { q } : {}),
    ...(brand.length > 0 ? { brand } : {}),
    ...(type && type !== "all" ? { type } : {}),
    ...(ids.length > 0 ? { ids } : {}),
    availability: readEnum(params, "availability", AVAILABILITIES) ?? "any",
    offer: readEnum(params, "offer", OFFERS) ?? "all",
    ...(priceMin != null ? { priceMin: swapped ? priceMax : priceMin } : {}),
    ...(priceMax != null ? { priceMax: swapped ? priceMin : priceMax } : {}),
    sort: readEnum(params, "sort", SORTS) ?? DEFAULT_SORT,
    page: readPositiveInt(params, "page") || 1,
    perPage: explicitPerPage ?? perPageOf(view),
  };
}

export type SearchParamsPatch = Record<string, string | string[] | null | undefined>;

export function updateSearchParams(
  current: Source,
  patch: SearchParamsPatch,
): URLSearchParams {
  const params = toSearchParams(current);

  for (const [key, value] of Object.entries(patch)) {
    params.delete(key);
    if (value == null || value === "") continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else {
      params.set(key, value);
    }
  }

  const touchedFilter = Object.keys(patch).some((key) =>
    (FILTER_KEYS as readonly string[]).includes(key),
  );
  if (touchedFilter && !("page" in patch)) params.delete("page");

  if (params.get("sort") === DEFAULT_SORT) params.delete("sort");
  if (params.get("availability") === "any") params.delete("availability");
  if (params.get("offer") === "all") params.delete("offer");
  if (params.get("type") === "all") params.delete("type");
  if (params.get("view") === DEFAULT_VIEW) params.delete("view");
  if (params.get("page") === "1") params.delete("page");

  return params;
}

export function searchParamsToQuery(params: URLSearchParams): string {
  const query = params.toString();
  return query ? `?${query}` : "";
}
