import type { Badge, CatalogBanner, Product } from "@/shared/api/types";

import { toSummary } from "./catalog-engine";
import { catalog } from "./catalog-fixture";
import { buildProductDetail } from "./product-detail";
import type { MockProduct } from "./types";

const SHOWCASE_LIMIT = 20;

function heroBadges(product: MockProduct): Badge[] {
  const stock: Badge[] = product.stockLabel
    ? [{ kind: "stock", label: product.stockLabel }]
    : [];
  return [...stock, ...product.badges];
}

export function featuredProducts(): Product[] {
  return catalog
    .filter((product) => product.hero)
    .map((product) => {
      const detail = buildProductDetail(product);

      return {
        id: product.id,
        slug: product.slug,
        title: product.title,
        shortTitle: detail.shortTitle,
        subtitle: detail.subtitle,
        categorySlug: product.categorySlug,
        price: product.price,
        rating: product.rating,
        badges: heroBadges(product),
        certifications: detail.certifications,
        images: product.images,
        inStock: product.inStock,
      } satisfies Product;
    });
}

const MIXED_BANNERS = [101, 110, 111, 104, 112];

export function catalogBanners(category?: string): CatalogBanner[] {
  const withCopy = catalog.filter((product) => product.banner);

  const scoped = category
    ? withCopy.filter((product) => product.categorySlug === category)
    : [];

  const source =
    scoped.length > 0
      ? scoped
      : MIXED_BANNERS.map((id) => withCopy.find((product) => product.id === id)).filter(
          (product): product is MockProduct => product != null,
        );

  return source.map((product) => ({
    id: product.id,
    title: product.banner!.title,
    subtitle: product.banner!.subtitle,
    image: product.images[0]!,
    href: `/product/${product.slug}`,
    certifications: buildProductDetail(product).certifications,
  }));
}

function page(items: MockProduct[], limit: number, offset: number) {
  const capped = items.slice(0, SHOWCASE_LIMIT);
  return {
    items: capped.slice(offset, offset + limit).map(toSummary),
    total: capped.length,
    limit,
    offset,
  };
}

export function bestOffers(limit = SHOWCASE_LIMIT, offset = 0) {
  const items = catalog
    .filter(
      (product) =>
        product.inStock &&
        product.rating.value >= 4.5 &&
        product.badges.some((badge) => badge.kind === "hit"),
    )
    .sort((a, b) => b.popularity - a.popularity);

  return page(items, limit, offset);
}

const SEASONAL = /зимн|утеплённ|утеплен|термо|флис|шапка/i;

export function seasonalOffers(limit = SHOWCASE_LIMIT, offset = 0) {
  const items = catalog
    .filter((product) => product.inStock && SEASONAL.test(product.title))
    .sort((a, b) => b.popularity - a.popularity);

  return page(items, limit, offset);
}
