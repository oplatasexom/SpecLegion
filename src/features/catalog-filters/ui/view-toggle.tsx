"use client";

import type { CatalogView } from "@/shared/lib/catalog-query";
import { parseView } from "@/shared/lib/catalog-query";
import { cn } from "@/shared/lib/cn";

import { useCatalogFilters } from "../model/use-catalog-filters";

function GridIcon({ cells }: { cells: number }) {
  const size = 24 / cells;
  const gap = size * 0.18;

  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      {Array.from({ length: cells * cells }, (_, index) => (
        <rect
          key={index}
          x={(index % cells) * size + gap}
          y={Math.floor(index / cells) * size + gap}
          width={size - gap * 2}
          height={size - gap * 2}
          rx={size * 0.16}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

const VIEWS: { value: CatalogView; cells: number; label: string }[] = [
  { value: "grid-3", cells: 2, label: "Крупная сетка" },
  { value: "grid-5", cells: 3, label: "Плотная сетка" },
];

export function ViewToggle() {
  const { params, apply } = useCatalogFilters();
  const current = parseView(params);

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Вид сетки">
      {VIEWS.map((view) => {
        const active = view.value === current;

        return (
          <button
            key={view.value}
            type="button"
            aria-label={view.label}
            aria-pressed={active}
            title={view.label}
            onClick={() => apply({ view: view.value })}
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-btn transition-colors",
              active
                ? "bg-brand-500 text-white"
                : "text-ink-muted hover:bg-brand-50 hover:text-brand-500",
            )}
          >
            <GridIcon cells={view.cells} />
          </button>
        );
      })}
    </div>
  );
}
