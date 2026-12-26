import type {
  CatalogFilters,
  Category,
  CatalogQuery,
  FilterOption,
  ProductPage,
  ProductSummary,
} from "@/shared/api/types";

import { selectVariants, variantIdOf } from "@/shared/lib/product-variant";
import { variantsOf } from "./variants";
import { catalog, typeLabel } from "./catalog-fixture";
import { AVAILABILITY, BRANDS, OFFERS, brandTitle } from "./dictionaries";
import { matchesQuery } from "./search";
import type { MockProduct } from "./types";

type Group = "brand" | "type" | "availability" | "offer" | "price" | "subcategory";

const MAX_PER_PAGE = 60;
const DEFAULT_PER_PAGE = 15;

function normalizeBrands(brand: CatalogQuery["brand"]): string[] {
  if (!brand) return [];
  return Array.isArray(brand) ? brand : [brand];
}

type Sections = Pick<Category, "slug" | "title" | "subcategories">[];

function searchScope(q: string | undefined, categories: Sections) {
  if (!q) return catalog;
  const sections = new Map(categories.map((category) => [category.slug, category]));
  return catalog.filter((product) => {
    const category = sections.get(product.categorySlug);
    const subcategory = category?.subcategories.find(
      (item) => item.slug === product.subcategory,
    );
    const haystack = [
      product.title,
      product.article,
      typeLabel(product.type),
      brandTitle(product.brand),
      category?.title,
      subcategory?.title,
    ].join(" ");
    return matchesQuery(haystack, q);
  });
}

function matches(product: MockProduct, query: CatalogQuery, skip?: Group): boolean {
  if (query.category && product.categorySlug !== query.category) return false;

  if (skip !== "subcategory" && query.subcategory) {
    if (product.subcategory !== query.subcategory) return false;
  }

  if (skip !== "brand") {
    const brands = normalizeBrands(query.brand);
    if (brands.length > 0 && !brands.includes(product.brand)) return false;
  }

  if (skip !== "type" && query.type && query.type !== "all") {
    if (product.type !== query.type) return false;
  }

  if (skip !== "availability" && query.availability && query.availability !== "any") {
    if (product.availability !== query.availability) return false;
  }

  if (skip !== "offer" && query.offer && query.offer !== "all") {
    if (!product.badges.some((badge) => badge.kind === query.offer)) return false;
  }

  if (skip !== "price") {
    if (query.priceMin != null && product.price.amount < query.priceMin) return false;
    if (query.priceMax != null && product.price.amount > query.priceMax) return false;
  }

  return true;
}

const comparators: Record<
  NonNullable<CatalogQuery["sort"]>,
  (a: MockProduct, b: MockProduct) => number
> = {
  popular: (a, b) => b.popularity - a.popularity,
  "price-asc": (a, b) => a.price.amount - b.price.amount,
  "price-desc": (a, b) => b.price.amount - a.price.amount,
  rating: (a, b) => b.rating.value - a.rating.value || b.rating.count - a.rating.count,
  new: (a, b) => b.addedAt - a.addedAt,
};

export function toSummary(product: MockProduct): ProductSummary {
  const {
    brand: _brand,
    type: _type,
    availability: _availability,
    popularity: _popularity,
    addedAt: _addedAt,
    subcategory: _subcategory,
    detail: _detail,
    hero: _hero,
    banner: _banner,
    ...summary
  } = product;
  const groups = variantsOf(product);
  return groups.length
    ? { ...summary, variantId: variantIdOf(groups, selectVariants(groups)) }
    : summary;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function queryCatalog(
  query: CatalogQuery,
  categories: Sections = [],
): ProductPage {
  if (query.ids && query.ids.length > 0) {
    const byId = new Map(catalog.map((product) => [product.id, product]));
    const items = query.ids
      .map((id) => byId.get(id))
      .filter((product): product is MockProduct => product != null)
      .map((product) => ({ ...toSummary(product), variants: variantsOf(product) }));

    return {
      items,
      page: 1,
      perPage: Math.max(items.length, 1),
      total: items.length,
      totalPages: 1,
    };
  }

  const found = searchScope(query.q, categories).filter((product) =>
    matches(product, query),
  );
  found.sort(comparators[query.sort ?? "popular"]);

  const perPage = clamp(Math.trunc(query.perPage ?? DEFAULT_PER_PAGE), 1, MAX_PER_PAGE);
  const totalPages = Math.ceil(found.length / perPage);
  const page = clamp(Math.trunc(query.page ?? 1), 1, Math.max(totalPages, 1));
  const start = (page - 1) * perPage;

  return {
    items: found.slice(start, start + perPage).map(toSummary),
    page,
    perPage,
    total: found.length,
    totalPages,
  };
}

function countOptions(
  products: MockProduct[],
  query: CatalogQuery,
  group: Group,
  options: readonly { value: string; label: string }[],
  belongs: (product: MockProduct, value: string) => boolean,
): FilterOption[] {
  const scope = products.filter((product) => matches(product, query, group));
  return options.map((option) => ({
    value: option.value,
    label: option.label,
    count: scope.filter((product) => belongs(product, option.value)).length,
  }));
}

export function buildFilters(
  query: CatalogQuery,
  subcategories: { slug: string; title: string }[] = [],
  categories: Sections = [],
): CatalogFilters {
  const products = searchScope(query.q, categories);
  const typeValues = [
    ...new Set(
      catalog
        .filter((product) => matches(product, { category: query.category }))
        .map((product) => product.type),
    ),
  ]
    .map((value) => ({ value, label: typeLabel(value) }))
    .sort((a, b) => a.label.localeCompare(b.label, "ru"));

  const withoutPrice = products.filter((product) => matches(product, query, "price"));
  const amounts = withoutPrice.map((product) => product.price.amount);

  const total = products.filter((product) => matches(product, query, "type")).length;
  const anyAvailability = products.filter((product) =>
    matches(product, query, "availability"),
  ).length;
  const anyOffer = products.filter((product) =>
    matches(product, query, "offer"),
  ).length;

  return {
    price:
      amounts.length > 0
        ? { min: Math.min(...amounts), max: Math.max(...amounts) }
        : fullPriceRange(query.category),

    subcategories: countOptions(
      products,
      query,
      "subcategory",
      subcategories.map((item) => ({ value: item.slug, label: item.title })),
      (product, value) => product.subcategory === value,
    ),

    offers: [
      { value: "all", label: "Все", count: anyOffer },
      ...countOptions(products, query, "offer", OFFERS, (product, value) =>
        product.badges.some((badge) => badge.kind === value),
      ),
    ],

    brands: countOptions(
      products,
      query,
      "brand",
      BRANDS,
      (product, value) => product.brand === value,
    ),

    availability: [
      { value: "any", label: "Все", count: anyAvailability },
      ...countOptions(
        products,
        query,
        "availability",
        AVAILABILITY,
        (product, value) => product.availability === value,
      ),
    ],

    types: [
      { value: "all", label: "Все", count: total },
      ...countOptions(
        products,
        query,
        "type",
        typeValues,
        (product, value) => product.type === value,
      ),
    ],
  };
}

function fullPriceRange(category?: string) {
  const amounts = catalog
    .filter((product) => !category || product.categorySlug === category)
    .map((product) => product.price.amount);

  return amounts.length > 0
    ? { min: Math.min(...amounts), max: Math.max(...amounts) }
    : { min: 0, max: 0 };
}
