import { fetchRelated } from "@/shared/api/catalog";
import type { RelatedKind } from "@/shared/api/types";

const KINDS: RelatedKind[] = ["similar", "bought-together"];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const { searchParams } = new URL(request.url);

  const raw = searchParams.get("kind");
  const kind = KINDS.find((item) => item === raw) ?? "similar";

  const limit = Number(searchParams.get("limit") ?? 10);
  const items = await fetchRelated(
    slug,
    kind,
    Number.isFinite(limit) ? Math.min(Math.max(Math.trunc(limit), 1), 20) : 10,
  );

  return Response.json({ items }, { headers: { "Cache-Control": "no-store" } });
}
