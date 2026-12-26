import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { fetchProductSlugs } from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { absoluteUrl } from "@/shared/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl(routes.home()), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl(routes.catalog()), changeFrequency: "daily", priority: 0.9 },

    { url: absoluteUrl(routes.company()), changeFrequency: "monthly", priority: 0.5 },
    {
      url: absoluteUrl(routes.companyReviews()),
      changeFrequency: "weekly",
      priority: 0.5,
    },
    { url: absoluteUrl(routes.policy()), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl(routes.services()), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl(routes.howToBuy()), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl(routes.payment()), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl(routes.delivery()), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl(routes.warranty()), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl(routes.contacts()), changeFrequency: "monthly", priority: 0.6 },
  ];

  const categories = await serverApi
    .GET("/categories", catalogCache("categories"))
    .catch(() => null);

  for (const category of categories?.data?.items ?? []) {
    pages.push({
      url: absoluteUrl(routes.catalog(category.slug)),
      changeFrequency: "weekly",
      priority: 0.8,
    });

    for (const subcategory of category.subcategories) {
      pages.push({
        url: absoluteUrl(routes.catalog(category.slug, subcategory.slug)),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }

  for (const slug of await fetchProductSlugs()) {
    pages.push({
      url: absoluteUrl(routes.product(slug)),
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return pages;
}
