import { z } from "zod";

const MIN_AUTHOR = 2;
const MAX_AUTHOR = 100;
const MAX_COMPANY = 150;
const MIN_TEXT = 10;
export const MAX_TEXT = 2000;

export const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
] as const;

export const FILE_ACCEPT = ALLOWED_FILE_TYPES.join(",");

export type CompanyReviewValues = {
  author: string;
  fromCompany: boolean;
  company: string;
  rating: number;
  text: string;
  file: File | null;
  consent: boolean;
};

export const EMPTY_COMPANY_REVIEW: CompanyReviewValues = {
  author: "",
  fromCompany: false,
  company: "",
  rating: 0,
  text: "",
  file: null,
  consent: false,
};

export type CompanyReviewErrors = Partial<Record<keyof CompanyReviewValues, string>>;

const fileSchema = z.custom<File | null>().superRefine((file, ctx) => {
  if (!file) return;

  if (!ALLOWED_FILE_TYPES.some((type) => type === file.type)) {
    ctx.addIssue({
      code: "custom",
      message: "Подойдёт фотография (JPG, PNG, WEBP) или PDF",
    });
  }

  if (file.size > MAX_FILE_SIZE) {
    ctx.addIssue({
      code: "custom",
      message: `Файл тяжелее ${Math.round(MAX_FILE_SIZE / 1024 / 1024)} МБ`,
    });
  }
});

const companyReviewSchema = z
  .object({
    author: z.string(),
    fromCompany: z.boolean(),
    company: z.string(),
    rating: z.number().int(),
    text: z.string(),
    file: fileSchema,
    consent: z.boolean(),
  })
  .superRefine((values, ctx) => {
    const author = values.author.trim();

    if (author.length < MIN_AUTHOR) {
      ctx.addIssue({ code: "custom", path: ["author"], message: "Как вас зовут?" });
    }

    if (author.length > MAX_AUTHOR) {
      ctx.addIssue({
        code: "custom",
        path: ["author"],
        message: `Не длиннее ${MAX_AUTHOR} символов`,
      });
    }

    if (values.fromCompany) {
      const company = values.company.trim();

      if (company.length < MIN_AUTHOR) {
        ctx.addIssue({
          code: "custom",
          path: ["company"],
          message: "Укажите название организации",
        });
      }

      if (company.length > MAX_COMPANY) {
        ctx.addIssue({
          code: "custom",
          path: ["company"],
          message: `Не длиннее ${MAX_COMPANY} символов`,
        });
      }
    }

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

    if (!values.consent) {
      ctx.addIssue({
        code: "custom",
        path: ["consent"],
        message: "Без согласия на обработку данных отзыв отправить нельзя",
      });
    }
  });

export function validateCompanyReview(
  values: CompanyReviewValues,
): CompanyReviewErrors {
  const result = companyReviewSchema.safeParse(values);
  if (result.success) return {};

  const errors: CompanyReviewErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof CompanyReviewValues | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }

  return errors;
}

export function companyReviewFromForm(form: FormData): CompanyReviewValues {
  const text = (field: string) => {
    const value = form.get(field);
    return typeof value === "string" ? value : "";
  };

  const file = form.get("file");

  return {
    author: text("author"),
    fromCompany: text("fromCompany") === "true",
    company: text("company"),
    rating: Number.parseInt(text("rating"), 10) || 0,
    text: text("text"),
    file: file instanceof File && file.size > 0 ? file : null,
    consent: text("consent") === "true",
  };
}

export function companyReviewToForm(values: CompanyReviewValues): FormData {
  const form = new FormData();

  form.set("author", values.author.trim());
  form.set("fromCompany", String(values.fromCompany));
  form.set("company", values.fromCompany ? values.company.trim() : "");
  form.set("rating", String(values.rating));
  form.set("text", values.text.trim());
  form.set("consent", String(values.consent));
  if (values.file) form.set("file", values.file);

  return form;
}
