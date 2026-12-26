import createClient from "openapi-fetch";

import { env } from "@/shared/config/env";

import type { paths } from "./generated/schema";

export const api = createClient<paths>({
  baseUrl: env.NEXT_PUBLIC_API_URL,
  headers: { "Content-Type": "application/json" },
});
