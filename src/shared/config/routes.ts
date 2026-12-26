export const routes = {
  home: () => "/",

  catalog: (categorySlug?: string, subcategorySlug?: string) => {
    if (!categorySlug) return "/catalog";
    if (!subcategorySlug) return `/catalog/${categorySlug}`;
    return `/catalog/${categorySlug}/${subcategorySlug}`;
  },

  product: (slug: string, variantId?: string) =>
    `/product/${slug}${variantId ? `?${variantId}` : ""}`,

  search: (query: string) => `/catalog?q=${encodeURIComponent(query)}`,

  company: () => "/company",
  companyReviews: () => "/company/reviews",
  policy: () => "/company/policy",

  services: () => "/services",

  service: (slug: string) => `/services#${slug}`,

  howToBuy: () => "/how-to-buy",
  payment: () => "/how-to-buy/payment",
  delivery: () => "/how-to-buy/delivery",
  warranty: () => "/how-to-buy/warranty",

  contacts: () => "/contacts",

  favorites: () => "/favorites",
  bookmarks: () => "/bookmarks",
  cart: () => "/cart",

  checkout: (onlyProductId?: number | string) =>
    onlyProductId == null
      ? "/checkout"
      : `/checkout?only=${encodeURIComponent(onlyProductId)}`,

  account: () => "/account",
  order: (id: string) => `/account/orders/${id}`,
  purchases: () => "/account/purchases",
  myReviews: () => "/account/reviews",
} as const;

export const mainNav = [
  { label: "Компания", href: routes.company() },
  { label: "Услуги", href: routes.services() },
  { label: "Как купить", href: routes.howToBuy() },
  { label: "Контакты", href: routes.contacts() },
] as const;

export const footerInfoNav = [
  { label: "О компании", href: routes.company() },
  { label: "Условия оплаты", href: routes.payment() },
  { label: "Условия доставки", href: routes.delivery() },
  { label: "Гарантия и возврат", href: routes.warranty() },
  { label: "Контакты", href: routes.contacts() },
] as const;

export const companyNav = [
  { label: "О компании", href: routes.company() },
  { label: "Отзывы", href: routes.companyReviews() },
  { label: "Политика", href: routes.policy() },
] as const;

export const helpNav = [
  { label: "Условия оплаты", href: routes.payment() },
  { label: "Условия доставки", href: routes.delivery() },
  { label: "Гарантия на товар", href: routes.warranty() },
] as const;
