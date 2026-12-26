"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { usePathname, useSearchParams } from "next/navigation";

import { catalogApi } from "@/shared/api/catalog-client";
import type { CatalogQuery, ProductPage } from "@/shared/api/types";
import type { CatalogView } from "@/shared/lib/catalog-query";
import { searchParamsToQuery, updateSearchParams } from "@/shared/lib/catalog-query";
import { cn } from "@/shared/lib/cn";
import { formatProductCount } from "@/shared/lib/format";
import { Pagination } from "@/shared/ui/pagination";
import { InteractiveProductCard } from "@/widgets/product-card/ui/interactive-product-card";

const STALE_MS = 5 * 60 * 1000;

const COLUMNS: Record<CatalogView, string> = {
  "grid-3": "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
  "grid-5": "grid-cols-2 md:grid-cols-3 xl:grid-cols-5",
};

export function CatalogGrid({
  initial,
  query,
  view,
}: {
  initial: ProductPage;
  query: CatalogQuery;
  view: CatalogView;
}) {
  const params = useSearchParams();
  const pathname = usePathname();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ["catalog", query],
    initialPageParam: initial.page,
    queryFn: async ({ pageParam }) => {
      const { data, error } = await catalogApi.GET("/products", {
        params: { query: { ...query, page: pageParam } },
      });
      if (error || !data) throw new Error("Не удалось загрузить товары");
      return data;
    },
    getNextPageParam: (last) =>
      last.page < last.totalPages ? last.page + 1 : undefined,
    initialData: { pages: [initial], pageParams: [initial.page] },
    staleTime: STALE_MS,
  });

  const items = data.pages.flatMap((page) => page.items);
  const total = data.pages[0]?.total ?? initial.total;
  const loaded = initial.perPage * (initial.page - 1) + items.length;

  if (total === 0) {
    return (
      <div className="rounded-card border border-line bg-surface px-6 py-16 text-center">
        <p className="font-display text-xl text-brand-900 uppercase">
          Ничего не нашлось
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
          Попробуйте убрать часть фильтров или изменить запрос — в каталоге наверняка
          есть что-то похожее.
        </p>
      </div>
    );
  }

  return (
    <div>
      <ul aria-busy={isFetchingNextPage} className={cn("grid gap-4", COLUMNS[view])}>
        {items.map((product) => (
          <li key={product.id} className="min-w-0">
            <InteractiveProductCard product={product} />
          </li>
        ))}
      </ul>

      {hasNextPage && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-8 text-sm font-medium text-brand-900 transition-colors hover:border-brand-500 hover:text-brand-500 disabled:opacity-60"
          >
            {isFetchingNextPage ? "Загружаем…" : "Показать ещё"}
          </button>

          <p className="text-xs text-ink-muted" aria-live="polite">
            Показано {loaded} из {formatProductCount(total)}
          </p>
        </div>
      )}

      <Pagination
        page={initial.page}
        totalPages={initial.totalPages}
        hrefFor={(page) =>
          `${pathname}${searchParamsToQuery(
            updateSearchParams(params, { page: page > 1 ? String(page) : null }),
          )}`
        }
        className="mt-10"
      />
    </div>
  );
}
