import type { Metadata } from "next";
import { connection } from "next/server";

import { companyNav, routes } from "@/shared/config/routes";
import { textPageMetadata } from "@/widgets/info-page/model/text-page-metadata";
import { TextPage } from "@/widgets/info-page/ui/text-page";

export async function generateMetadata(): Promise<Metadata> {
  return textPageMetadata("company", routes.company());
}

export default async function CompanyPage() {

  await connection();

  return (
    <TextPage slug="company" crumbs={[]} nav={companyNav} active={routes.company()} />
  );
}
