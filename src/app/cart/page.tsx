import type { Metadata } from "next";
import { connection } from "next/server";

import { fetchPickupPoints } from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { Cart } from "@/widgets/cart/ui/cart";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { RecentlyViewed } from "@/widgets/recently-viewed/ui/recently-viewed";

export const metadata: Metadata = {
  title: "Корзина",
  robots: { index: false, follow: true },
};

export default async function CartPage() {
  await connection();

  const [categories, contacts, services, pickupPoints] = await Promise.all([
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
    fetchPickupPoints(),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы корзины");
  }

  return (
    <>
      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 lg:pt-6">
          <Breadcrumbs
            items={[{ label: "Главная", href: routes.home() }, { label: "Корзина" }]}
          />
        </Container>

        <Cart pickupPoints={pickupPoints} />

        <RecentlyViewed />
      </main>

      <Footer
        categories={categories.data!.items}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
