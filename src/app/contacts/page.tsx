import type { Metadata } from "next";
import { connection } from "next/server";

import { fetchLayout } from "@/shared/api/layout";
import { routes } from "@/shared/config/routes";
import { absoluteUrl, breadcrumbList } from "@/shared/lib/seo";
import type { Crumb } from "@/shared/ui/breadcrumbs";
import { JsonLd } from "@/shared/ui/json-ld";
import { ContactDetails } from "@/widgets/contacts/ui/contact-details";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { InfoPage } from "@/widgets/info-page/ui/info-page";

export const metadata: Metadata = {
  title: "Контакты",
  description:
    "Адрес, телефоны и почта «Спецлегиона» в Ростове-на-Дону. Здесь же можно написать сообщение менеджеру и построить маршрут до склада.",
  alternates: { canonical: routes.contacts() },
};

const crumbs: Crumb[] = [
  { label: "Главная", href: routes.home() },
  { label: "Контакты" },
];

export default async function ContactsPage() {
  await connection();

  const { categories, contacts, services } = await fetchLayout();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbList(crumbs),
            {
              "@type": "Organization",
              "@id": absoluteUrl("/#organization"),
              name: "СпецЛегион",
              url: absoluteUrl(routes.home()),
              email: contacts.email,
              telephone: contacts.phones.map((phone) => phone.phoneHref),
              address: {
                "@type": "PostalAddress",
                streetAddress: contacts.address,
                addressCountry: "RU",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: contacts.lat,
                longitude: contacts.lon,
              },
              openingHours: contacts.workingHours,
            },
          ],
        }}
      />

      <Header categories={categories} contacts={contacts} />

      <main>
        <InfoPage title="Контакты" crumbs={crumbs}>
          <ContactDetails contacts={contacts} />
        </InfoPage>
      </main>

      <Footer categories={categories} services={services} contacts={contacts} />
    </>
  );
}
