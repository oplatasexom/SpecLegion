import type { Metadata } from "next";
import { connection } from "next/server";

import { helpNav, routes } from "@/shared/config/routes";
import { textPageMetadata } from "@/widgets/info-page/model/text-page-metadata";
import { TextPage } from "@/widgets/info-page/ui/text-page";

export async function generateMetadata(): Promise<Metadata> {
  return textPageMetadata("warranty", routes.warranty());
}

export default async function WarrantyPage() {
  await connection();

  return (
    <TextPage
      slug="warranty"
      crumbs={[{ label: "Помощь", href: routes.howToBuy() }]}
      nav={helpNav}
      active={routes.warranty()}
    />
  );
}
