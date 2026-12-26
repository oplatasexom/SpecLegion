import { notFound } from "next/navigation";

import { ContentBlocks } from "@/entities/content/ui/content-blocks";
import { fetchContentPage } from "@/shared/api/catalog";
import { fetchLayout } from "@/shared/api/layout";
import type { ContentPageSlug } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { breadcrumbList } from "@/shared/lib/seo";
import type { Crumb } from "@/shared/ui/breadcrumbs";
import { JsonLd } from "@/shared/ui/json-ld";
import { Footer } from "@/widgets/footer/ui/footer";
import { Header } from "@/widgets/header/ui/header";

import type { InfoNavItem } from "./info-nav";
import { InfoPage } from "./info-page";

export async function TextPage({
  slug,
  crumbs,
  nav,
  active,
}: {
  slug: ContentPageSlug;
  crumbs: Crumb[];
  nav?: readonly InfoNavItem[];
  active?: string;
}) {
  const [layout, page] = await Promise.all([fetchLayout(), fetchContentPage(slug)]);

  if (!page) notFound();

  const trail: Crumb[] = [
    { label: "Главная", href: routes.home() },
    ...crumbs,
    { label: page.title },
  ];

  return (
    <>
      <JsonLd
        data={{ "@context": "https://schema.org", "@graph": [breadcrumbList(trail)] }}
      />

      <Header categories={layout.categories} contacts={layout.contacts} />

      <main>
        <InfoPage title={page.title} crumbs={trail} nav={nav} active={active}>
          <ContentBlocks blocks={page.blocks} />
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
