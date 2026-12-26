import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";

import { findById } from "@/shared/api/mock/catalog-fixture";
import { reviewPage } from "@/shared/api/mock/reviews";
import type { ReviewSort } from "@/shared/api/types";
import { ProductReviews } from "./product-reviews";

const get = vi.hoisted(() => vi.fn());
vi.mock("@/shared/api/catalog-client", () => ({ catalogApi: { GET: get } }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
it("загружает отзывы после 50-го и начинает новую сортировку с первой страницы", async () => {
  const product = findById(111)!;
  const initial = reviewPage(product, { perPage: 25 });
  get.mockImplementation(
    async (
      _path: string,
      {
        params: { query },
      }: { params: { query: { perPage: number; page: number; sort: ReviewSort } } },
    ) => ({
      data: reviewPage(product, { ...query, perPage: Math.min(query.perPage, 50) }),
    }),
  );
  const user = userEvent.setup();
  render(
    <QueryClientProvider client={new QueryClient()}>
      <ProductReviews initial={initial} title={product.title} slug={product.slug} />
    </QueryClientProvider>,
  );
  const count = () => screen.getAllByRole("article").length;
  const more = () => screen.getByRole("button", { name: "Показать ещё отзывы" });
  expect(count()).toBe(25);
  await user.click(more());
  await waitFor(() => expect(count()).toBe(50));
  await user.click(more());
  await waitFor(() => expect(count()).toBe(75));
  await user.selectOptions(screen.getByLabelText("Сортировка отзывов"), "rating-asc");
  await waitFor(() => expect(count()).toBe(25));
  expect(get.mock.calls.at(-1)?.[1].params.query).toMatchObject({
    page: 1,
    sort: "rating-asc",
  });
});
