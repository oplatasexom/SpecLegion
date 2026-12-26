"use client";

import { useState } from "react";

import type { CatalogFilters } from "@/shared/api/types";
import FilterIcon from "@/shared/assets/icons/ui/filter.svg";
import { Modal } from "@/shared/ui/modal";

import { FilterPanel } from "./filter-panel";

export function MobileFilters({
  filters,
  total,
}: {
  filters: CatalogFilters;
  total: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-10 items-center gap-2 rounded-btn border border-line bg-surface px-4 text-sm font-medium text-brand-900 transition-colors hover:border-brand-500 hover:text-brand-500"
      >
        <FilterIcon aria-hidden className="size-4" />
        Фильтр
      </button>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Фильтр"
        description={`Найдено товаров: ${total}`}
        className="max-h-[85dvh] overflow-y-auto"
      >
        <FilterPanel filters={filters} className="border-0 p-0" />

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-btn bg-accent-500 px-5 font-medium text-white transition-colors hover:bg-accent-600"
        >
          Показать товары
        </button>
      </Modal>
    </>
  );
}
