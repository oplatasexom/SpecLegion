import { z } from "zod";

import { createProductReview, fetchProductReviews } from "@/shared/api/catalog";
import type { ReviewSort } from "@/shared/api/types";

const SORTS: ReviewSort[] = ["new", "rating-desc", "rating-asc"];

function positive(value: string | null, fallback: number, max: number): number {
  const parsed = Number(value ?? fallback);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(Math.trunc(parsed), 1), max);
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const { searchParams } = new URL(request.url);

  const raw = searchParams.get("sort");
  const sort = SORTS.find((item) => item === raw) ?? "new";

  const page = await fetchProductReviews(slug, {
    sort,
    page: positive(searchParams.get("page"), 1, 10_000),
    perPage: positive(searchParams.get("perPage"), 5, 50),
  });

  if (!page) {
    return Response.json(
      { code: "not_found", message: "Товар не найден" },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(page, { headers: { "Cache-Control": "no-store" } });
}

const draftSchema = z.object({
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(10).max(2000),
  pros: z.string().trim().max(300).nullish(),
  cons: z.string().trim().max(300).nullish(),
});

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const body = await request.json().catch(() => null);
  const parsed = draftSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { code: "bad_request", message: "Отзыв не прошёл проверку" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const result = await createProductReview(slug, parsed.data);

  if ("notFound" in result) {
    return Response.json(
      { code: "not_found", message: "Товар не найден" },
      { status: 404, headers: { "Cache-Control": "no-store" } },
    );
  }

  if ("conflict" in result) {
    return Response.json(
      { code: "already_reviewed", message: "Вы уже оставили отзыв об этом товаре" },
      { status: 409, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(result, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });
}
