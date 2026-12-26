import type { Metadata } from "next";
import { connection } from "next/server";

import { fetchCompanyReviews } from "@/shared/api/catalog";
import { fetchLayout } from "@/shared/api/layout";
import { companyNav, routes } from "@/shared/config/routes";
import { breadcrumbList } from "@/shared/lib/seo";
import type { Crumb } from "@/shared/ui/breadcrumbs";
import { JsonLd } from "@/shared/ui/json-ld";
import { CompanyReviews } from "@/widgets/company-reviews/ui/company-reviews";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";
import { InfoPage } from "@/widgets/info-page/ui/info-page";

export const metadata: Metadata = {
  title: "Отзывы о компании",
  description:
    "Отзывы клиентов «Спецлегиона» о поставках спецодежды, обуви и СИЗ. Здесь же можно оставить свой — от себя или от лица организации.",
  alternates: { canonical: routes.companyReviews() },
};

const crumbs: Crumb[] = [
  { label: "Главная", href: routes.home() },
  { label: "О компании", href: routes.company() },
  { label: "Отзывы" },
];

export default async function CompanyReviewsPage() {
  await connection();

  const [layout, reviews] = await Promise.all([fetchLayout(), fetchCompanyReviews()]);

  return (
    <>
      <JsonLd
        data={{ "@context": "https://schema.org", "@graph": [breadcrumbList(crumbs)] }}
      />

      <Header categories={layout.categories} contacts={layout.contacts} />

      <main>
        <InfoPage
          title="Отзывы"
          crumbs={crumbs}
          nav={companyNav}
          active={routes.companyReviews()}
        >
          <CompanyReviews reviews={reviews} />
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
