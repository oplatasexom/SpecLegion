import type { Metadata } from "next";
import { connection } from "next/server";

import { helpNav, routes } from "@/shared/config/routes";
import { textPageMetadata } from "@/widgets/info-page/model/text-page-metadata";
import { TextPage } from "@/widgets/info-page/ui/text-page";

export async function generateMetadata(): Promise<Metadata> {
  return textPageMetadata("payment", routes.payment());
}

export default async function PaymentPage() {
  await connection();

  return (
    <TextPage
      slug="payment"
      crumbs={[{ label: "Помощь", href: routes.howToBuy() }]}
      nav={helpNav}
      active={routes.payment()}
    />
  );
}
