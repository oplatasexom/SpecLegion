"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

import { useRecentlyViewed } from "@/features/recently-viewed/model/recently-viewed-store";
import { catalogApi } from "@/shared/api/catalog-client";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";
import { InteractiveProductCard } from "@/widgets/product-card/ui/interactive-product-card";

const EMPTY: number[] = [];

export function RecentlyViewed({ excludeId }: { excludeId?: number } = {}) {
  const stored = useRecentlyViewed((state) => (state.hydrated ? state.ids : EMPTY));

  const ids = useMemo(
    () => (excludeId == null ? stored : stored.filter((id) => id !== excludeId)),
    [stored, excludeId],
  );

  const { data } = useQuery({
    queryKey: ["recently-viewed", ids],
    enabled: ids.length > 0,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await catalogApi.GET("/products", {
        params: { query: { ids } },
      });
      if (error || !data) throw new Error("Не удалось загрузить историю просмотров");
      return data;
    },
  });

  const items = data?.items ?? [];
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="recently-viewed-heading" className="py-12 lg:py-16">
      <Container>
        <SectionHeading id="recently-viewed-heading">
          Недавно вы смотрели
        </SectionHeading>

        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {items.map((product) => (
            <li key={product.id} className="min-w-0">
              <InteractiveProductCard product={product} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
