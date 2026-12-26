import type { Metadata } from "next";
import { connection } from "next/server";

import { companyNav, routes } from "@/shared/config/routes";
import { textPageMetadata } from "@/widgets/info-page/model/text-page-metadata";
import { TextPage } from "@/widgets/info-page/ui/text-page";

export async function generateMetadata(): Promise<Metadata> {
  return textPageMetadata("policy", routes.policy());
}

export default async function PolicyPage() {
  await connection();

  return (
    <TextPage
      slug="policy"
      crumbs={[{ label: "О компании", href: routes.company() }]}
      nav={companyNav}
      active={routes.policy()}
    />
  );
}
