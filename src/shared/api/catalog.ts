import "server-only";

import type {
  CatalogBanner,
  CatalogFilters,
  CatalogQuery,
  Category,
  ContentPage,
  DeliveryMethod,
  DeliveryService,
  GeocodePlace,
  Order,
  OrderDraft,
  OrderFilter,
  PaymentMethod,
  PickupPoint,
  Product,
  ProductDetail,
  ProductPage,
  ProductReview,
  ProductReviewDraft,
  ProductReviewPage,
  ProductSummary,
  Profile,
  RelatedKind,
  Review,
  ReviewAttachment,
  ReviewDraft,
  ReviewList,
  ReviewSort,
  UserReview,
} from "@/shared/api/types";

import { buildFilters, queryCatalog } from "./mock/catalog-engine";
import { catalog, findBySlug } from "./mock/catalog-fixture";
import {
  companyReviews,
  createCompanyReview as saveCompanyReview,
} from "./mock/company-reviews";
import { contentPage } from "./mock/content-pages";
import { searchPlaces } from "./mock/geo-places";
import {
  DELIVERY_METHODS,
  DELIVERY_SERVICES,
  PAYMENT_METHODS,
  PICKUP_POINTS,
} from "./mock/checkout";
import { myReviews } from "./mock/my-reviews";
import * as orders from "./mock/orders";
import { buildProductDetail } from "./mock/product-detail";
import { PROFILE } from "./mock/profile";
import { relatedProducts } from "./mock/related";
import { createReview, reviewPage } from "./mock/reviews";
import {
  bestOffers,
  catalogBanners,
  featuredProducts,
  seasonalOffers,
} from "./mock/showcase";

export async function fetchCatalogPage(
  query: CatalogQuery,
  categories: Category[] = [],
): Promise<ProductPage> {
  return queryCatalog(query, categories);
}

export async function fetchCatalogFilters(
  query: CatalogQuery,
  categories: Category[] = [],
): Promise<CatalogFilters> {
  return buildFilters(
    query,
    categories.find((item) => item.slug === query.category)?.subcategories,
    categories,
  );
}

export async function fetchProduct(slug: string): Promise<ProductDetail | null> {
  const product = findBySlug(slug);
  return product ? buildProductDetail(product) : null;
}

export async function fetchRelated(
  slug: string,
  kind: RelatedKind,
  limit = 10,
): Promise<ProductSummary[]> {
  const product = findBySlug(slug);
  return product ? relatedProducts(product, kind, limit) : [];
}

export async function fetchProductReviews(
  slug: string,
  options: { sort?: ReviewSort; page?: number; perPage?: number } = {},
): Promise<ProductReviewPage | null> {
  const product = findBySlug(slug);
  return product ? reviewPage(product, options) : null;
}

export async function fetchFeatured(): Promise<Product[]> {
  return featuredProducts();
}

export async function fetchCatalogBanners(category?: string): Promise<CatalogBanner[]> {
  return catalogBanners(category);
}

export async function fetchBestOffers(limit?: number, offset?: number) {
  return bestOffers(limit, offset);
}

export async function fetchSeasonalOffers(limit?: number, offset?: number) {
  return seasonalOffers(limit, offset);
}

export async function fetchProductSlugs(): Promise<string[]> {
  return catalog.map((product) => product.slug);
}

export async function fetchContentPage(slug: string): Promise<ContentPage | null> {
  return contentPage(slug);
}

export async function fetchCompanyReviews(limit?: number): Promise<ReviewList> {
  return companyReviews(limit);
}

export async function createCompanyReview(
  draft: Omit<ReviewDraft, "file">,
  attachment: ReviewAttachment | null = null,
): Promise<Review> {
  return saveCompanyReview(draft, attachment);
}

export async function fetchProfile(): Promise<Profile> {
  return PROFILE;
}

export async function fetchPickupPoints(): Promise<PickupPoint[]> {
  return PICKUP_POINTS;
}

export async function fetchDeliveryServices(): Promise<DeliveryService[]> {
  return DELIVERY_SERVICES;
}

export async function fetchPlaces(query: string, limit = 5): Promise<GeocodePlace[]> {
  return searchPlaces(query, limit);
}

export async function fetchDeliveryMethods(): Promise<DeliveryMethod[]> {
  return DELIVERY_METHODS;
}

export async function fetchPaymentMethods(): Promise<PaymentMethod[]> {
  return PAYMENT_METHODS;
}

export async function fetchOrders(filter?: OrderFilter): Promise<Order[]> {
  return orders.ordersByStatus(filter);
}

export async function fetchOrder(id: string): Promise<Order | null> {
  return orders.findOrder(id);
}

export async function createOrder(
  draft: OrderDraft,
): Promise<Order | { error: string }> {
  return orders.createOrder(draft);
}

export async function fetchMyReviews(): Promise<UserReview[]> {
  return myReviews();
}

export async function createProductReview(
  slug: string,
  draft: ProductReviewDraft,
): Promise<ProductReview | { notFound: true } | { conflict: true }> {
  const product = findBySlug(slug);
  if (!product) return { notFound: true };

  const result = createReview(product, draft);
  return "conflict" in result ? result : result.review;
}
