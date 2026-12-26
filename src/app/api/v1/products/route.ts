import { fetchCatalogPage } from "@/shared/api/catalog";
import { catalogCache, serverApi } from "@/shared/api/server";
import { parseCatalogQuery } from "@/shared/lib/catalog-query";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = parseCatalogQuery(searchParams);
  const categories = query.q
    ? await serverApi.GET("/categories", catalogCache("categories"))
    : undefined;
  const page = await fetchCatalogPage(query, categories?.data?.items);

  return Response.json(page, {
    headers: { "Cache-Control": "no-store" },
  });
}
