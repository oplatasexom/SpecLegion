import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_API_URL: z.url().default("http://localhost:4010"),
  API_URL: z.url().optional(),
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

const parsed = schema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  API_URL: process.env.API_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!parsed.success) {
  throw new Error(
    `Некорректные переменные окружения:\n${z.prettifyError(parsed.error)}`,
  );
}

export const env = {
  ...parsed.data,
  apiUrl:
    typeof window === "undefined"
      ? (parsed.data.API_URL ?? parsed.data.NEXT_PUBLIC_API_URL)
      : parsed.data.NEXT_PUBLIC_API_URL,
} as const;
