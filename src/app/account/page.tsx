import type { Metadata } from "next";
import { connection } from "next/server";

import { OrderCard } from "@/entities/order/ui/order-card";
import { fetchMyReviews, fetchOrders, fetchProfile } from "@/shared/api/catalog";
import EmptyBoxIcon from "@/shared/assets/icons/empty/empty-box.svg";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { formatPhone } from "@/shared/lib/format";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { EmptyState } from "@/shared/ui/empty-state";
import { AccountNav } from "@/widgets/account/ui/account-nav";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";

export const metadata: Metadata = {
  title: "Личный кабинет",
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  await connection();

  const [categories, contacts, services, profile, active, completed, reviews] =
    await Promise.all([
      serverApi.GET("/categories", catalogCache("categories")),
      serverApi.GET("/contacts", catalogCache("contacts")),
      serverApi.GET("/services", catalogCache("services")),
      fetchProfile(),
      fetchOrders("active"),
      fetchOrders("completed"),
      fetchMyReviews(),
    ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные личного кабинета");
  }

  return (
    <>
      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 lg:pt-6">
          <Breadcrumbs
            items={[
              { label: "Главная", href: routes.home() },
              { label: "Личный кабинет" },
            ]}
          />
        </Container>

        <Container className="py-6 lg:py-10">
          <div className="flex flex-wrap items-center gap-4">
            <span
              aria-hidden
              className="inline-flex size-14 items-center justify-center rounded-full bg-brand-900 text-xl font-semibold text-white"
            >
              {profile.firstName.slice(0, 1)}
              {profile.lastName.slice(0, 1)}
            </span>

            <div>
              <h1 className="font-display text-3xl text-brand-900 lg:text-section">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="mt-1 text-sm text-ink-muted">
                {formatPhone(profile.phoneHref)}
                {profile.email && ` · ${profile.email}`}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <AccountNav purchases={completed.length} reviews={reviews.length} />
          </div>

          <section className="mt-10" aria-labelledby="active-orders">
            <h2 id="active-orders" className="font-display text-2xl text-brand-900">
              Действующие заказы
            </h2>

            {active.length === 0 ? (
              <EmptyState
                className="mt-4"
                icon={EmptyBoxIcon}
                title="Активных заказов нет"
                description="Как только оформите заказ, он появится здесь — со сроком и отслеживанием."
                action={{ label: "Перейти в каталог", href: routes.catalog() }}
              />
            ) : (
              <ul className="mt-4 space-y-3">
                {active.map((order) => (
                  <li key={order.id}>
                    <OrderCard order={order} />
                  </li>
                ))}
              </ul>
            )}
          </section>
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
