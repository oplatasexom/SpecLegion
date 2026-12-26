import type { Metadata } from "next";
import { connection } from "next/server";

import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { CollectionPage } from "@/widgets/collection-page/ui/collection-page";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { RecentlyViewed } from "@/widgets/recently-viewed/ui/recently-viewed";

export const metadata: Metadata = {
  title: "Избранное",
  robots: { index: false, follow: true },
};

export default async function FavoritesPage() {
  await connection();

  const [categories, contacts, services] = await Promise.all([
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы избранного");
  }

  return (
    <>
      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 lg:pt-6">
          <Breadcrumbs
            items={[{ label: "Главная", href: routes.home() }, { label: "Избранное" }]}
          />
        </Container>

        <CollectionPage kind="favorites" />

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
