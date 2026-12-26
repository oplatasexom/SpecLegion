import type { Metadata } from "next";
import { connection } from "next/server";

import {
  fetchBestOffers,
  fetchCompanyReviews,
  fetchFeatured,
  fetchSeasonalOffers,
} from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { absoluteUrl } from "@/shared/lib/seo";
import { JsonLd } from "@/shared/ui/json-ld";
import { About } from "@/widgets/about/ui/about";
import { Blog } from "@/widgets/blog/ui/blog";
import { CategoryGrid } from "@/widgets/category-grid/ui/category-grid";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { Hero } from "@/widgets/hero/ui/hero";
import { Partners } from "@/widgets/partners/ui/partners";
import { ProductShowcase } from "@/widgets/product-showcase/ui/product-showcase";
import { PromoSlider } from "@/widgets/promo-slider/ui/promo-slider";
import { RecentlyViewed } from "@/widgets/recently-viewed/ui/recently-viewed";
import { Reviews } from "@/widgets/reviews/ui/reviews";
import { ServicesSlider } from "@/widgets/services-slider/ui/services-slider";
import { Upcoming } from "@/widgets/upcoming/ui/upcoming";

export const metadata: Metadata = {
  alternates: { canonical: routes.home() },
};

export default async function HomePage() {
  await connection();

  const [
    categories,
    contacts,
    slides,
    upcoming,
    services,
    partners,
    blog,
    about,
    reviews,
    featured,
    bestOffers,
    seasonal,
  ] = await Promise.all([
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/promo-slides", catalogCache("promo-slides")),
    serverApi.GET("/products/upcoming", catalogCache("upcoming")),
    serverApi.GET("/services", catalogCache("services")),
    serverApi.GET("/partners", catalogCache("partners")),
    serverApi.GET("/blog/posts", catalogCache("blog")),
    serverApi.GET("/about", catalogCache("about")),
    fetchCompanyReviews(6),
    fetchFeatured(),
    fetchBestOffers(),
    fetchSeasonalOffers(),
  ]);

  const results = [
    categories,
    contacts,
    slides,
    upcoming,
    services,
    partners,
    blog,
    about,
  ];

  if (results.some((result) => result.error || !result.data)) {
    throw new Error("Не удалось загрузить данные главной страницы");
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": absoluteUrl("/#organization"),
              name: "СпецЛегион",
              url: absoluteUrl(routes.home()),
              logo: absoluteUrl("/icon.svg"),
              telephone: contacts.data!.phones.map((phone) => phone.phoneHref),
              areaServed: "RU",
            },
            {
              "@type": "WebSite",
              url: absoluteUrl(routes.home()),
              name: "СпецЛегион",
              inLanguage: "ru-RU",
              publisher: { "@id": absoluteUrl("/#organization") },
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: absoluteUrl("/catalog?q={search_term_string}"),
                },
                "query-input": "required name=search_term_string",
              },
            },
          ],
        }}
      />

      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Hero products={featured} />
        <PromoSlider slides={slides.data!.items} />
        <CategoryGrid categories={categories.data!.items} />

        <ProductShowcase
          id="best-offers"
          title="Лучшие предложения"
          products={bestOffers.items}
          total={bestOffers.total}
          initialRows={1}
        />

        <Partners partners={partners.data!.items} />
        <Blog posts={blog.data!.items} channelUrl={blog.data!.channelUrl} />
        <About about={about.data!} />
        <Reviews reviews={reviews.items} total={reviews.total} />

        <ProductShowcase
          id="seasonal-offers"
          title="Сезонные предложения"
          products={seasonal.items}
          total={seasonal.total}
          initialRows={2}
        />

        <Upcoming items={upcoming.data!.items} />

        <RecentlyViewed />

        <ServicesSlider services={services.data!.items} />
      </main>

      <Footer
        categories={categories.data!.items}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
