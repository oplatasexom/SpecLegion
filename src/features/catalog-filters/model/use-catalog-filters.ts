"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

import type { SearchParamsPatch } from "@/shared/lib/catalog-query";
import { searchParamsToQuery, updateSearchParams } from "@/shared/lib/catalog-query";

export function useCatalogFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  const apply = useCallback(
    (
      patch: SearchParamsPatch,
      { history = "push" }: { history?: "push" | "replace" } = {},
    ) => {
      const next = updateSearchParams(params, patch);
      const href = `${pathname}${searchParamsToQuery(next)}`;

      startTransition(() => {
        if (history === "replace") router.replace(href, { scroll: false });
        else router.push(href, { scroll: false });
      });
    },
    [params, pathname, router],
  );

  return { params, apply, pending };
}
