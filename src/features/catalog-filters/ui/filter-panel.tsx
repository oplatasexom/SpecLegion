"use client";

import { usePathname } from "next/navigation";
import { useId } from "react";

import type { CatalogFilters } from "@/shared/api/types";
import FilterIcon from "@/shared/assets/icons/ui/filter.svg";
import { cn } from "@/shared/lib/cn";
import { Checkbox } from "@/shared/ui/checkbox";
import { CollapsibleSection } from "@/shared/ui/collapsible-section";
import { Radio } from "@/shared/ui/radio";
import { Select } from "@/shared/ui/select";

import { useCatalogFilters } from "../model/use-catalog-filters";
import { FilterSearch } from "./filter-search";
import { PriceFilter } from "./price-filter";
import { SubcategoryFilter } from "./subcategory-filter";

export function FilterPanel({
  filters,
  className,
}: {
  filters: CatalogFilters;
  className?: string;
}) {
  const pathname = usePathname();
  const { params, apply, pending } = useCatalogFilters();

  const offerId = useId();

  const brands = params.getAll("brand");
  const type = params.get("type") ?? "all";
  const availability = params.get("availability") ?? "any";
  const offer = params.get("offer") ?? "all";

  function toggleBrand(value: string, checked: boolean) {
    const next = checked ? [...brands, value] : brands.filter((item) => item !== value);
    apply({ brand: next });
  }

  return (
    <form
      action={pathname}
      method="get"
      aria-label="Фильтры каталога"
      className={cn(
        "rounded-card border border-line bg-surface p-4 transition-opacity lg:p-5",
        pending && "opacity-60",
        className,
      )}
    >
      <input type="hidden" name="sort" value={params.get("sort") ?? ""} />
      <input type="hidden" name="view" value={params.get("view") ?? ""} />

      <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-brand-900 uppercase">
        <FilterIcon aria-hidden className="size-4" />
        Фильтр
      </p>

      <div className="mt-4">
        <FilterSearch />
      </div>
      {filters.subcategories.length > 0 && (
        <div className="mt-5">
          <CollapsibleSection title="Раздел">
            <SubcategoryFilter options={filters.subcategories} />
          </CollapsibleSection>
        </div>
      )}

      <div className="mt-5">
        <PriceFilter range={filters.price} />
      </div>

      <div className="mt-5">
        <label htmlFor={offerId} className="text-sm font-semibold text-brand-900">
          Наши предложения
        </label>
        <Select
          id={offerId}
          name="offer"
          className="mt-2 w-full"
          value={offer}
          onChange={(event) => apply({ offer: event.target.value })}
          options={filters.offers.map((option) => ({
            value: option.value,
            label:
              option.value === "all"
                ? option.label
                : `${option.label} (${option.count})`,
          }))}
        />
      </div>

      <div className="mt-5">
        <CollapsibleSection title="Ассортимент">
          <ul>
            {filters.brands.map((option) => (
              <li key={option.value}>
                <Checkbox
                  name="brand"
                  value={option.value}
                  label={option.label}
                  count={option.count}
                  checked={brands.includes(option.value)}
                  disabled={option.count === 0 && !brands.includes(option.value)}
                  onChange={(event) => toggleBrand(option.value, event.target.checked)}
                />
              </li>
            ))}
          </ul>
        </CollapsibleSection>

        <CollapsibleSection title="В наличии" defaultOpen={false}>
          <ul>
            {filters.availability.map((option) => (
              <li key={option.value}>
                <Radio
                  name="availability"
                  value={option.value}
                  label={option.label}
                  count={option.count}
                  checked={availability === option.value}
                  disabled={option.count === 0 && availability !== option.value}
                  onChange={() => apply({ availability: option.value })}
                />
              </li>
            ))}
          </ul>
        </CollapsibleSection>

        <CollapsibleSection title="Тип">
          <ul className="max-h-64 [scrollbar-width:thin] [scrollbar-color:var(--color-brand-500)_transparent] overflow-y-auto pr-2">
            {filters.types.map((option) => (
              <li key={option.value}>
                <Radio
                  name="type"
                  value={option.value}
                  label={option.label}
                  count={option.count}
                  checked={type === option.value}
                  disabled={option.count === 0 && type !== option.value}
                  onChange={() => apply({ type: option.value })}
                />
              </li>
            ))}
          </ul>
        </CollapsibleSection>
      </div>

      <button type="submit" className="sr-only">
        Применить фильтры
      </button>
    </form>
  );
}
