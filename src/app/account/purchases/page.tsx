import type { Metadata } from "next";
import { connection } from "next/server";

import { fetchMyReviews, fetchOrders } from "@/shared/api/catalog";
import EmptyBoxIcon from "@/shared/assets/icons/empty/empty-box.svg";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { EmptyState } from "@/shared/ui/empty-state";
import { Purchases } from "@/widgets/account/ui/purchases";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";

export const metadata: Metadata = {
  title: "Покупки",
  robots: { index: false, follow: false },
};

export default async function PurchasesPage() {
  await connection();

  const [categories, contacts, services, orders, reviews] = await Promise.all([
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
    fetchOrders("completed"),
    fetchMyReviews(),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы покупок");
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
              { label: "Покупки" },
            ]}
          />
        </Container>

        <Container className="py-6 lg:py-10">
          <h1 className="font-display text-3xl text-brand-900 lg:text-section">
            Покупки
          </h1>

          {orders.length === 0 ? (
            <EmptyState
              className="mt-6"
              icon={EmptyBoxIcon}
              title="Покупок пока нет"
              description="Здесь появятся товары из полученных заказов — их можно будет заказать снова в одно нажатие."
              action={{ label: "Перейти в каталог", href: routes.catalog() }}
            />
          ) : (
            <div className="mt-6">
              <Purchases orders={orders} reviews={reviews} />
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
