import type { Metadata } from "next";
import { connection } from "next/server";

import {
  fetchDeliveryMethods,
  fetchDeliveryServices,
  fetchPaymentMethods,
  fetchPickupPoints,
  fetchProfile,
} from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import { routes } from "@/shared/config/routes";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";
import { Checkout } from "@/widgets/checkout/ui/checkout";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";

export const metadata: Metadata = {
  title: "Оформление заказа",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function readOnly(raw: string | string[] | undefined): number | string | undefined {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value == null) return undefined;

  if (/^[1-9]\d*:.+$/.test(value)) return value;
  const id = Number(value);
  return Number.isFinite(id) && id > 0 ? id : undefined;
}

export default async function CheckoutPage({ searchParams }: Props) {
  await connection();

  const [
    { only },
    categories,
    contacts,
    services,
    pickupPoints,
    deliveryServices,
    deliveryMethods,
    paymentMethods,
    profile,
  ] = await Promise.all([
    searchParams,
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
    fetchPickupPoints(),
    fetchDeliveryServices(),
    fetchDeliveryMethods(),
    fetchPaymentMethods(),
    fetchProfile(),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные оформления заказа");
  }

  return (
    <>
      <Header categories={categories.data!.items} contacts={contacts.data!} />

      <main>
        <Container className="pt-4 lg:pt-6">
          <Breadcrumbs
            items={[
              { label: "Главная", href: routes.home() },
              { label: "Корзина", href: routes.cart() },
              { label: "Оформление" },
            ]}
          />
        </Container>

        <Checkout
          pickupPoints={pickupPoints}
          deliveryServices={deliveryServices}
          deliveryMethods={deliveryMethods}
          paymentMethods={paymentMethods}
          profile={profile}
          onlyProductId={readOnly(only)}
        />
      </main>

      <Footer
        categories={categories.data!.items}
        services={services.data!.items}
        contacts={contacts.data!}
      />
    </>
  );
}
