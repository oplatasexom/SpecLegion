import { z } from "zod";

const MIN_TEXT = 10;
export const MAX_TEXT = 2000;
export const MAX_ASIDE = 300;

const reviewSchema = z
  .object({
    rating: z.number().int(),
    text: z.string(),
    pros: z.string(),
    cons: z.string(),
  })
  .superRefine((values, ctx) => {
    if (values.rating < 1 || values.rating > 5) {
      ctx.addIssue({ code: "custom", path: ["rating"], message: "Поставьте оценку" });
    }

    const text = values.text.trim();

    if (text.length < MIN_TEXT) {
      ctx.addIssue({
        code: "custom",
        path: ["text"],
        message: `Расскажите подробнее — хотя бы ${MIN_TEXT} символов`,
      });
    }

    if (text.length > MAX_TEXT) {
      ctx.addIssue({
        code: "custom",
        path: ["text"],
        message: `Не длиннее ${MAX_TEXT} символов`,
      });
    }

    for (const field of ["pros", "cons"] as const) {
      if (values[field].trim().length > MAX_ASIDE) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `Не длиннее ${MAX_ASIDE} символов`,
        });
      }
    }
  });

export type ReviewValues = z.infer<typeof reviewSchema>;

export type ReviewErrors = Partial<Record<keyof ReviewValues, string>>;

export const EMPTY_REVIEW: ReviewValues = { rating: 0, text: "", pros: "", cons: "" };

export function validateReview(values: ReviewValues): ReviewErrors {
  const result = reviewSchema.safeParse(values);
  if (result.success) return {};

  const errors: ReviewErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ReviewValues | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }

  return errors;
}
