import { fetchProduct } from "@/shared/api/catalog";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    return Response.json(
      { code: "not_found", message: "Товар не найден" },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(product, { headers: { "Cache-Control": "no-store" } });
}
