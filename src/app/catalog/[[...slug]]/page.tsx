import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { ActiveFilters } from "@/features/catalog-filters/ui/active-filters";
import { FilterPanel } from "@/features/catalog-filters/ui/filter-panel";
import { MobileFilters } from "@/features/catalog-filters/ui/mobile-filters";
import { SortSelect } from "@/features/catalog-filters/ui/sort-select";
import { ViewToggle } from "@/features/catalog-filters/ui/view-toggle";
import {
  fetchBestOffers,
  fetchCatalogBanners,
  fetchCatalogFilters,
  fetchCatalogPage,
} from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import type { Category } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { parseCatalogQuery, parseView } from "@/shared/lib/catalog-query";
import {
  absoluteUrl,
  breadcrumbList,
  catalogRobots,
  isFilteredCatalog,
} from "@/shared/lib/seo";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { JsonLd } from "@/shared/ui/json-ld";
import { CatalogBanner } from "@/widgets/catalog-banner/ui/catalog-banner";
import { CatalogGrid } from "@/widgets/catalog-grid/ui/catalog-grid";
import { CatalogInfo } from "@/widgets/catalog-info/ui/catalog-info";
import { CatalogNav } from "@/widgets/catalog-nav/ui/catalog-nav";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { ProductShowcase } from "@/widgets/product-showcase/ui/product-showcase";
import { RecentlyViewed } from "@/widgets/recently-viewed/ui/recently-viewed";
import { ServicesSlider } from "@/widgets/services-slider/ui/services-slider";

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const number = new Intl.NumberFormat("ru-RU");

function readRoute(slug: string[] | undefined) {
  if (slug && slug.length > 2) notFound();
  const [category, subcategory] = slug ?? [];
  return { category, subcategory };
}

async function loadCategories(): Promise<Category[]> {
  const { data, error } = await serverApi.GET(
    "/categories",
    catalogCache("categories"),
  );
  if (error || !data) throw new Error("Не удалось загрузить категории");
  return data.items;
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  await connection();

  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { category: categorySlug, subcategory: subcategorySlug } = readRoute(slug);

  const filtered = isFilteredCatalog(query);
  const shared = {
    robots: catalogRobots(filtered),
    alternates: { canonical: routes.catalog(categorySlug, subcategorySlug) },
  } satisfies Metadata;

  if (!categorySlug) return { title: "Каталог", ...shared };

  const category = (await loadCategories()).find((item) => item.slug === categorySlug);
  if (!category) return { title: "Каталог", ...shared };

  const subcategory = category.subcategories.find(
    (item) => item.slug === subcategorySlug,
  );

  return {
    title: subcategory ? `${category.title} — ${subcategory.title}` : category.title,
    description: `${category.title}: ${number.format(category.productCount)} товаров в наличии и под заказ. Доставка по России.`,
    ...shared,
  };
}

export default async function CatalogPage({ params, searchParams }: Props) {
  await connection();

  const [{ slug }, rawSearchParams] = await Promise.all([params, searchParams]);
  const { category: categorySlug, subcategory: subcategorySlug } = readRoute(slug);

  const query = parseCatalogQuery(rawSearchParams, {
    category: categorySlug,
    subcategory: subcategorySlug,
  });
  const view = parseView(rawSearchParams);
  const sections = loadCategories();

  const [
    categories,
    contacts,
    services,
    banners,
    description,
    bestOffers,
    page,
    filters,
  ] = await Promise.all([
    sections,
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
    fetchCatalogBanners(categorySlug),
    serverApi.GET("/catalog/description", {
      ...catalogCache("catalog-description"),
      params: { query: { category: categorySlug } },
    }),
    fetchBestOffers(),
    query.q
      ? sections.then((items) => fetchCatalogPage(query, items))
      : fetchCatalogPage(query),
    sections.then((items) => fetchCatalogFilters(query, items)),
  ]);

  if (contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы каталога");
  }

  const category = categorySlug
    ? categories.find((item) => item.slug === categorySlug)
    : undefined;

  if (categorySlug && !category) notFound();

  const subcategory = subcategorySlug
    ? category?.subcategories.find((item) => item.slug === subcategorySlug)
    : undefined;
  if (subcategorySlug && !subcategory) notFound();

  const title = subcategory?.title ?? category?.title ?? "Каталог";
  const basePath = routes.catalog(category?.slug);

  const crumbs = [
    { label: "Главная", href: routes.home() },
    { label: "Каталог", href: routes.catalog() },
    ...(category
      ? [{ label: category.title, href: routes.catalog(category.slug) }]
      : []),
    ...(subcategory ? [{ label: subcategory.title }] : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumbs),
            {
              "@type": "ItemList",
              name: title,
              numberOfItems: page.items.length,
              itemListElement: page.items.map((product, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(routes.product(product.slug)),
                name: product.title,
              })),
            },
          ],
        }}
      />

      <Header categories={categories} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 pb-6 lg:pt-6">
          <Breadcrumbs items={crumbs} />

          <h1 className="mt-5 flex flex-wrap items-baseline gap-3 font-display text-3xl text-brand-900 uppercase sm:text-5xl lg:text-hero">
            {title}
            <span className="font-sans text-base font-normal text-ink-muted sm:text-xl">
              ({number.format(page.total)})
            </span>
          </h1>
        </Container>

        <CatalogNav categories={categories} activeSlug={category?.slug} />

        <CatalogBanner banners={banners} />

        <section aria-labelledby="catalog-heading" className="py-8 lg:py-12">
          <h2 id="catalog-heading" className="sr-only">
            Товары каталога
          </h2>

          <Container className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-8">
            <aside className="hidden lg:sticky lg:top-[116px] lg:block lg:self-start">
              <FilterPanel filters={filters} />
            </aside>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <div className="lg:hidden">
                  <MobileFilters filters={filters} total={page.total} />
                </div>

                <SortSelect />

                <div className="ml-auto">
                  <ViewToggle />
                </div>
              </div>

              <ActiveFilters
                className="mt-4"
                filters={filters}
                basePath={basePath}
                subcategory={
                  subcategory && category
                    ? {
                        title: subcategory.title,
                        href: routes.catalog(category.slug),
                      }
                    : undefined
                }
              />

              <div className="mt-6">
                <CatalogGrid initial={page} query={query} view={view} />
              </div>
            </div>
          </Container>
        </section>

        <ProductShowcase
          id="best-offers"
          title="Лучшие предложения"
          products={bestOffers.items}
          total={bestOffers.total}
          initialRows={1}
        />

        <RecentlyViewed />

        {description.data && <CatalogInfo description={description.data} />}

        <ServicesSlider services={services.data!.items} />
      </main>

      <Footer
        categories={categories}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
