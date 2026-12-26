import createClient from "openapi-fetch";

import type { paths } from "./generated/schema";

export const catalogApi = createClient<paths>({ baseUrl: "/api/v1" });
