import {
  companyReviewFromForm,
  validateCompanyReview,
} from "@/features/company-review/model/review-schema";
import { createCompanyReview, fetchCompanyReviews } from "@/shared/api/catalog";
import type { ReviewAttachment } from "@/shared/api/types";

const DEFAULT_LIMIT = 6;
const MAX_LIMIT = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = Number(searchParams.get("limit") ?? DEFAULT_LIMIT);
  const limit = Number.isFinite(raw)
    ? Math.min(Math.max(Math.trunc(raw), 1), MAX_LIMIT)
    : DEFAULT_LIMIT;

  return Response.json(await fetchCompanyReviews(limit), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);

  if (!form) {
    return badRequest("Не удалось разобрать форму");
  }

  const values = companyReviewFromForm(form);
  const errors = validateCompanyReview(values);
  const firstError = Object.values(errors)[0];

  if (firstError) {
    return badRequest(firstError);
  }

  const attachment: ReviewAttachment | null = values.file
    ? {
        name: values.file.name,
        size: values.file.size,
        contentType: values.file.type,
        url: null,
      }
    : null;

  const review = await createCompanyReview(
    {
      author: values.author,
      company: values.fromCompany ? values.company : null,
      rating: values.rating,
      text: values.text,
      consent: true,
    },
    attachment,
  );

  return Response.json(review, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });
}

function badRequest(message: string) {
  return Response.json(
    { code: "bad_request", message },
    { status: 400, headers: { "Cache-Control": "no-store" } },
  );
}
