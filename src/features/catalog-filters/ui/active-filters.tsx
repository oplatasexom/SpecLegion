"use client";

import Link from "next/link";

import type { CatalogFilters } from "@/shared/api/types";
import { searchParamsToQuery, updateSearchParams } from "@/shared/lib/catalog-query";
import { cn } from "@/shared/lib/cn";

import { useCatalogFilters } from "../model/use-catalog-filters";

const number = new Intl.NumberFormat("ru-RU");

type Chip = { key: string; label: string; remove: () => void };

function labelOf(options: CatalogFilters[keyof CatalogFilters], value: string) {
  if (!Array.isArray(options)) return value;
  return options.find((option) => option.value === value)?.label ?? value;
}

export function ActiveFilters({
  filters,
  basePath,
  subcategory,
  className,
}: {
  filters: CatalogFilters;
  basePath: string;
  subcategory?: { title: string; href: string };
  className?: string;
}) {
  const { params, apply } = useCatalogFilters();

  const chips: Chip[] = [];

  const q = params.get("q");
  if (q)
    chips.push({ key: "q", label: `Поиск: ${q}`, remove: () => apply({ q: null }) });

  for (const value of params.getAll("brand")) {
    chips.push({
      key: `brand-${value}`,
      label: labelOf(filters.brands, value),
      remove: () =>
        apply({ brand: params.getAll("brand").filter((item) => item !== value) }),
    });
  }

  const type = params.get("type");
  if (type && type !== "all") {
    chips.push({
      key: "type",
      label: labelOf(filters.types, type),
      remove: () => apply({ type: null }),
    });
  }

  const availability = params.get("availability");
  if (availability && availability !== "any") {
    chips.push({
      key: "availability",
      label: labelOf(filters.availability, availability),
      remove: () => apply({ availability: null }),
    });
  }

  const offer = params.get("offer");
  if (offer && offer !== "all") {
    chips.push({
      key: "offer",
      label: labelOf(filters.offers, offer),
      remove: () => apply({ offer: null }),
    });
  }

  const priceMin = params.get("priceMin");
  const priceMax = params.get("priceMax");
  if (priceMin || priceMax) {
    const from = number.format(Number(priceMin ?? filters.price.min));
    const to = number.format(Number(priceMax ?? filters.price.max));
    chips.push({
      key: "price",
      label: `${from} — ${to} ₽`,
      remove: () => apply({ priceMin: null, priceMax: null }),
    });
  }

  const total = chips.length + (subcategory ? 1 : 0);
  if (total === 0) return null;

  const kept = new URLSearchParams();
  for (const key of ["view", "sort"] as const) {
    const value = params.get(key);
    if (value) kept.set(key, value);
  }

  const chipClass =
    "inline-flex items-center gap-1.5 rounded-chip bg-chip py-1 pr-1.5 pl-2.5 text-sm text-brand-900 transition-colors hover:bg-brand-50";

  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {subcategory && (
        <li>
          <Link
            href={`${subcategory.href}${searchParamsToQuery(updateSearchParams(params, { page: null }))}`}
            className={chipClass}
          >
            {subcategory.title}
            <Cross label={`Убрать фильтр «${subcategory.title}»`} />
          </Link>
        </li>
      )}

      {chips.map((chip) => (
        <li key={chip.key}>
          <button type="button" onClick={chip.remove} className={chipClass}>
            {chip.label}
            <Cross label={`Убрать фильтр «${chip.label}»`} />
          </button>
        </li>
      ))}

      {total > 1 && (
        <li>
          <Link
            href={`${basePath}${searchParamsToQuery(kept)}`}
            className="px-2 text-sm text-ink-muted underline-offset-4 transition-colors hover:text-brand-500 hover:underline"
          >
            Сбросить всё
          </Link>
        </li>
      )}
    </ul>
  );
}

function Cross({ label }: { label: string }) {
  return (
    <>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="size-4 text-ink-muted"
      >
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </>
  );
}
