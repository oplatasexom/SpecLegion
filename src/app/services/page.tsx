import type { Metadata } from "next";
import { connection } from "next/server";

import { fetchLayout } from "@/shared/api/layout";
import { routes } from "@/shared/config/routes";
import { breadcrumbList } from "@/shared/lib/seo";
import type { Crumb } from "@/shared/ui/breadcrumbs";
import { JsonLd } from "@/shared/ui/json-ld";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { InfoPage } from "@/widgets/info-page/ui/info-page";
import { ServicesGrid } from "@/widgets/services-grid/ui/services-grid";

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Услуги «Спецлегиона»: индивидуальный пошив спецодежды, термотрансферная печать логотипов, изготовление табличек и стендов, участие в тендерах, благоустройство территории.",
  alternates: { canonical: routes.services() },
};

const crumbs: Crumb[] = [
  { label: "Главная", href: routes.home() },
  { label: "Услуги" },
];

export default async function ServicesPage() {
  await connection();

  const layout = await fetchLayout();

  return (
    <>
      <JsonLd
        data={{ "@context": "https://schema.org", "@graph": [breadcrumbList(crumbs)] }}
      />

      <Header categories={layout.categories} contacts={layout.contacts} />

      <main>
        <InfoPage title="Услуги" crumbs={crumbs}>
          <ServicesGrid services={layout.services} />
        </InfoPage>
      </main>

      <Footer
        categories={layout.categories}
        services={layout.services}
        contacts={layout.contacts}
      />
    </>
  );
}
