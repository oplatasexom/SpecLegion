import type { Metadata } from "next";

import { fetchContentPage } from "@/shared/api/catalog";
import type { ContentPageSlug } from "@/shared/api/types";

export async function textPageMetadata(
  slug: ContentPageSlug,
  canonical: string,
): Promise<Metadata> {
  const page = await fetchContentPage(slug);

  if (!page) return { alternates: { canonical } };

  return {
    title: page.title,
    description: page.description ?? undefined,
    alternates: { canonical },
  };
}
