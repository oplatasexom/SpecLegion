import { z } from "zod";

import { fetchPlaces } from "@/shared/api/catalog";

const querySchema = z.object({
  q: z.string().min(2),
  limit: z.coerce.number().int().min(1).max(20).default(5),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const parsed = querySchema.safeParse({
    q: searchParams.get("q") ?? "",
    limit: searchParams.get("limit") ?? undefined,
  });

  if (!parsed.success) {
    return Response.json(
      { code: "bad_request", message: "Введите хотя бы два символа" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const items = await fetchPlaces(parsed.data.q, parsed.data.limit);

  return Response.json(
    { items },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
