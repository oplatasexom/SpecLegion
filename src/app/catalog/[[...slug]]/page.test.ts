import { expect, it, vi } from "vitest";
import CatalogPage from "./page";
vi.mock("server-only", () => ({}));
vi.mock("next/server", () => ({ connection: async () => {} }));
vi.mock("@/shared/api/server", () => ({
  catalogCache: () => ({}),
  serverApi: {
    GET: async () => ({
      data: {
        items: [{ slug: "spetsodezhda", subcategories: [{ slug: "zimnyaya" }] }],
      },
    }),
  },
}));
it("отклоняет лишний сегмент после существующей подкатегории", async () => {
  await expect(
    CatalogPage({
      params: Promise.resolve({ slug: ["spetsodezhda", "zimnyaya", "extra"] }),
      searchParams: Promise.resolve({}),
    }),
  ).rejects.toMatchObject({ digest: "NEXT_HTTP_ERROR_FALLBACK;404" });
});
