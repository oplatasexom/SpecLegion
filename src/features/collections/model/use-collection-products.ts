"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { catalogApi } from "@/shared/api/catalog-client";
import type { ProductSummary } from "@/shared/api/types";

import type { useFavorites } from "./stores";

type CollectionContents = {
  products: ProductSummary[];
  isLoading: boolean;
  isError: boolean;
  retry: () => void;
};

const EMPTY: never[] = [];

export function useCollectionProducts(store: typeof useFavorites): CollectionContents {
  const ids = store((state) => (state.hydrated ? state.ids : EMPTY));

  const requested = useMemo(() => [...ids].reverse(), [ids]);

  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["collection-products", requested],
    enabled: requested.length > 0,
    staleTime: 60 * 1000,
    queryFn: async () => {
      const { data, error } = await catalogApi.GET("/products", {
        params: { query: { ids: requested } },
      });
      if (error || !data) throw new Error("Не удалось загрузить список");
      return data.items;
    },
  });

  return {
    products: data ?? [],
    isLoading: requested.length > 0 && isPending,
    isError,
    retry: () => void refetch(),
  };
}
