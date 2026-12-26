import "server-only";

import createClient from "openapi-fetch";

import { env } from "@/shared/config/env";

import type { paths } from "./generated/schema";

const CATALOG_REVALIDATE = 300;

const REFERENCE_REVALIDATE = 60 * 60 * 24;

const REFERENCE_TAGS = new Set([
  "categories",
  "contacts",
  "services",
  "partners",
  "about",
  "catalog-description",
]);

export const serverApi = createClient<paths>({
  baseUrl: env.apiUrl,
  headers: { "Content-Type": "application/json" },
});

export function catalogCache(tag: string) {
  return {
    next: {
      revalidate: REFERENCE_TAGS.has(tag) ? REFERENCE_REVALIDATE : CATALOG_REVALIDATE,
      tags: [tag],
    },
  };
}
