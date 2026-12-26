"use client";

import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import { useState } from "react";

import { ProductReviewCard } from "@/entities/product/ui/product-review-card";
import { RatingSummary } from "@/entities/product/ui/rating-summary";
import { catalogApi } from "@/shared/api/catalog-client";
import type { ProductReviewPage, ReviewSort } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";
import { Select } from "@/shared/ui/select";

const LeaveReview = dynamic(
  () => import("@/features/product-review/ui/leave-review").then((m) => m.LeaveReview),
  { ssr: false },
);

const SORTS: { value: ReviewSort; label: string }[] = [
  { value: "new", label: "Сначала новые" },
  { value: "rating-desc", label: "Сначала высокие оценки" },
  { value: "rating-asc", label: "Сначала низкие оценки" },
];

export function ProductReviews({
  slug,
  title,
  initial,
}: {
  slug: string;
  title: string;
  initial: ProductReviewPage;
}) {
  const queryClient = useQueryClient();
  const [sort, setSort] = useState<ReviewSort>("new");
  const { data, isFetching, hasNextPage, fetchNextPage, isError } = useInfiniteQuery({
    queryKey: ["product-reviews", slug, sort, initial.perPage],
    initialPageParam: 1,
    initialData: sort === "new" ? { pages: [initial], pageParams: [1] } : undefined,
    staleTime: 5 * 60 * 1000,
    placeholderData: (previous) => previous,
    queryFn: async ({ pageParam }) => {
      const { data, error } = await catalogApi.GET("/products/{slug}/reviews", {
        params: {
          path: { slug },
          query: { sort, page: pageParam, perPage: initial.perPage },
        },
      });
      if (error || !data) throw new Error("Не удалось загрузить отзывы");
      return data;
    },
    getNextPageParam: (last) =>
      last.page < last.totalPages ? last.page + 1 : undefined,
  });
  const current = data?.pages[0] ?? initial;
  const items = data?.pages.flatMap((page) => page.items) ?? initial.items;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-28 py-10 lg:py-14"
    >
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionHeading id="reviews-heading">Отзывы</SectionHeading>

          <div className="flex flex-wrap items-center gap-3">
            {initial.total > 0 && (
              <Select
                aria-label="Сортировка отзывов"
                options={SORTS}
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value as ReviewSort);
                }}
              />
            )}

            <LeaveReview
              slug={slug}
              title={title}
              className="h-10 px-5 text-sm"
              onCreated={() => {
                void queryClient.invalidateQueries({
                  queryKey: ["product-reviews", slug],
                });
              }}
            />
          </div>
        </div>

        {current.total > 0 ? (
          <>
            <RatingSummary summary={current.summary} className="mt-6" />

            <ul
              className={`mt-8 grid gap-4 lg:grid-cols-2 ${
                isFetching ? "opacity-60" : ""
              }`}
            >
              {items.map((review) => (
                <li key={review.id}>
                  <ProductReviewCard review={review} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-6 text-sm text-ink-muted">
            Отзывов пока нет. Расскажите, как товар показал себя в работе, — ваш будет
            первым.
          </p>
        )}

        {isError && (
          <p role="alert" className="mt-4 text-sm text-accent-600">
            Не удалось загрузить отзывы. Повторите попытку.
          </p>
        )}
        {hasNextPage && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              disabled={isFetching}
              onClick={() => void fetchNextPage()}
              className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-6 text-sm font-medium text-brand-900 transition-colors hover:border-brand-500 hover:text-brand-500 disabled:opacity-60"
            >
              {isFetching ? "Загружаем…" : "Показать ещё отзывы"}
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
