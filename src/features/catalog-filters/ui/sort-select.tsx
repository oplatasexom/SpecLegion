"use client";

import { Select } from "@/shared/ui/select";

import { useCatalogFilters } from "../model/use-catalog-filters";

const OPTIONS = [
  { value: "popular", label: "Популярности" },
  { value: "price-asc", label: "Возрастанию стоимости" },
  { value: "price-desc", label: "Убыванию стоимости" },
  { value: "rating", label: "Рейтингу" },
  { value: "new", label: "Новинкам" },
];

export function SortSelect() {
  const { params, apply } = useCatalogFilters();

  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="catalog-sort"
        className="text-sm whitespace-nowrap text-ink-muted"
      >
        Сортировать по
      </label>
      <Select
        id="catalog-sort"
        value={params.get("sort") ?? "popular"}
        onChange={(event) => apply({ sort: event.target.value })}
        options={OPTIONS}
        className="min-w-0"
      />
    </div>
  );
}
