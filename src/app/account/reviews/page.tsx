import type { Metadata } from "next";
import { connection } from "next/server";

import { fetchMyReviews } from "@/shared/api/catalog";
import ReviewsIcon from "@/shared/assets/icons/actions/reviews.svg";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { EmptyState } from "@/shared/ui/empty-state";
import { MyReviews } from "@/widgets/account/ui/my-reviews";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";

export const metadata: Metadata = {
  title: "Мои отзывы",
  robots: { index: false, follow: false },
};

export default async function MyReviewsPage() {
  await connection();

  const [categories, contacts, services, reviews] = await Promise.all([
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
    fetchMyReviews(),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы отзывов");
  }

  return (
    <>
      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 lg:pt-6">
          <Breadcrumbs
            items={[
              { label: "Главная", href: routes.home() },
              { label: "Личный кабинет", href: routes.account() },
              { label: "Мои отзывы" },
            ]}
          />
        </Container>

        <Container className="py-6 lg:py-10">
          <h1 className="font-display text-3xl text-brand-900 lg:text-section">
            Мои отзывы
          </h1>

          {reviews.length === 0 ? (
            <EmptyState
              className="mt-6"
              icon={ReviewsIcon}
              title="Отзывов пока нет"
              description="Оставить отзыв можно на странице покупок — о товарах, которые вы уже получили."
              action={{ label: "К покупкам", href: routes.purchases() }}
            />
          ) : (
            <div className="mt-6 max-w-3xl">
              <MyReviews reviews={reviews} />
            </div>
          )}
        </Container>
      </main>

      <Footer
        categories={categories.data!.items}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
