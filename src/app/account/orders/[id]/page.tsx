import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { fetchOrder } from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { OrderDetail } from "@/widgets/order-detail/ui/order-detail";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();

  const order = await fetchOrder((await params).id);

  return {
    title: order ? `Заказ № ${order.number}` : "Заказ не найден",
    robots: { index: false, follow: false },
  };
}

export default async function OrderPage({ params }: Props) {
  await connection();

  const [{ id }, categories, contacts, services] = await Promise.all([
    params,
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы заказа");
  }

  const order = await fetchOrder(id);

  if (!order) notFound();

  return (
    <>
      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 lg:pt-6">
          <Breadcrumbs
            items={[
              { label: "Главная", href: routes.home() },
              { label: "Личный кабинет", href: routes.account() },
              { label: `Заказ № ${order.number}` },
            ]}
          />
        </Container>

        <OrderDetail order={order} />
      </main>

      <Footer
        categories={categories.data!.items}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
