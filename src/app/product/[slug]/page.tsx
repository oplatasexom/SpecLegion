import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { selectedProduct } from "@/entities/product/model/variant-price";
import { TrackProductView } from "@/features/recently-viewed/ui/track-product-view";
import { fetchProduct, fetchProductReviews, fetchRelated } from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import type { Category } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatPrice } from "@/shared/lib/format";
import { absoluteUrl, breadcrumbList } from "@/shared/lib/seo";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { JsonLd } from "@/shared/ui/json-ld";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { ProductInfo } from "@/widgets/product-detail/ui/product-info";
import { ProductReviews } from "@/widgets/product-detail/ui/product-reviews";
import { ProductSummary } from "@/widgets/product-detail/ui/product-summary";
import { ProductShowcase } from "@/widgets/product-showcase/ui/product-showcase";
import { RecentlyViewed } from "@/widgets/recently-viewed/ui/recently-viewed";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const REVIEWS_PER_PAGE = 6;

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  await connection();

  const { slug } = await params;
  const base = await fetchProduct(slug);

  if (!base) return { title: "Товар не найден", robots: { index: false } };
  const product = selectedProduct(base, await searchParams);

  return {
    title: `${product.title} — купить по цене ${formatPrice(product.price)}`,
    description: product.description[0],
    alternates: { canonical: routes.product(slug) },
    openGraph: {
      title: product.title,
      description: product.description[0],
      images: product.images.slice(0, 1),
      type: "website",
    },
  };
}

export default async function ProductPage({ params, searchParams }: Props) {
  await connection();

  const [{ slug }, selection] = await Promise.all([params, searchParams]);
  const base = await fetchProduct(slug);
  if (!base) notFound();
  const product = selectedProduct(base, selection);

  const [categories, contacts, services, reviews, similar, together] =
    await Promise.all([
      serverApi.GET("/categories", catalogCache("categories")),
      serverApi.GET("/contacts", catalogCache("contacts")),
      serverApi.GET("/services", catalogCache("services")),
      fetchProductReviews(slug, { perPage: REVIEWS_PER_PAGE }),
      fetchRelated(slug, "similar", 10),
      fetchRelated(slug, "bought-together", 10),
    ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы товара");
  }

  const category = (categories.data!.items as Category[]).find(
    (item) => item.slug === product.categorySlug,
  );
  const subcategory = category?.subcategories.find(
    (item) => item.slug === product.subcategorySlug,
  );

  const crumbs = [
    { label: "Главная", href: routes.home() },
    { label: "Каталог", href: routes.catalog() },
    ...(category
      ? [{ label: category.title, href: routes.catalog(category.slug) }]
      : []),
    ...(subcategory && category
      ? [
          {
            label: subcategory.title,
            href: routes.catalog(category.slug, subcategory.slug),
          },
        ]
      : []),
    { label: product.shortTitle ?? product.title },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumbs),
            {
              "@type": "Product",
              name: product.title,
              description: product.description[0],
              sku: product.article,
              image: product.images.map((image) => absoluteUrl(image)),
              brand: { "@type": "Brand", name: product.brand.title },
              ...(product.rating.count > 0
                ? {
                    aggregateRating: {
                      "@type": "AggregateRating",
                      ratingValue: product.rating.value.toFixed(1),
                      reviewCount: product.rating.count,
                      bestRating: 5,
                      worstRating: 1,
                    },
                  }
                : {}),
              offers: {
                "@type": "Offer",
                url: absoluteUrl(routes.product(slug, product.variantId)),
                price: product.price.amount,
                priceCurrency: product.price.currency,
                itemCondition: "https://schema.org/NewCondition",
                availability: product.inStock
                  ? "https://schema.org/InStock"
                  : base.inStock
                    ? "https://schema.org/OutOfStock"
                    : "https://schema.org/PreOrder",
                seller: { "@type": "Organization", name: "СпецЛегион" },
              },
              review: (reviews?.items ?? []).slice(0, 5).map((item) => ({
                "@type": "Review",
                author: { "@type": "Person", name: item.author },
                datePublished: item.publishedAt,
                reviewBody: item.text,
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: item.rating,
                  bestRating: 5,
                  worstRating: 1,
                },
              })),
            },
          ],
        }}
      />

      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 pb-6 lg:pt-6">
          <Breadcrumbs items={crumbs} />
        </Container>

        <ProductSummary product={product} contacts={contacts.data!} />

        <ProductInfo product={product} />

        {reviews && (
          <ProductReviews
            slug={slug}
            title={product.shortTitle ?? product.title}
            initial={reviews}
          />
        )}

        <ProductShowcase
          id="bought-together"
          title="С этим товаром покупают"
          products={together}
          total={together.length}
          initialRows={1}
        />

        <ProductShowcase
          id="similar"
          title="Похожие товары"
          products={similar}
          total={similar.length}
          initialRows={1}
        />

        <TrackProductView productId={product.id} />
        <RecentlyViewed excludeId={product.id} />
      </main>

      <Footer
        categories={categories.data!.items}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
