"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import type { FilterOption } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { searchParamsToQuery } from "@/shared/lib/catalog-query";

export function SubcategoryFilter({
  options,
  className,
}: {
  options: FilterOption[];
  className?: string;
}) {
  const pathname = usePathname();
  const params = useSearchParams();

  const [, , category, current] = pathname.split("/");
  if (!category || options.length === 0) return null;

  const kept = new URLSearchParams(params);
  kept.delete("page");
  const query = searchParamsToQuery(kept);

  const items = [{ value: "", label: "Все разделы", count: 0 }, ...options];

  return (
    <ul className={cn("space-y-1", className)}>
      {items.map((option) => {
        const active = option.value === (current ?? "");
        const empty = option.value !== "" && option.count === 0;

        return (
          <li key={option.value || "all"}>
            <Link
              href={`${routes.catalog(category, option.value || undefined)}${query}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-baseline gap-2 rounded-chip px-2 py-1.5 text-sm transition-colors",
                active
                  ? "bg-brand-50 font-medium text-brand-900"
                  : "text-ink hover:bg-chip hover:text-brand-500",
                empty && "text-ink-muted",
              )}
            >
              <span className="min-w-0 flex-1">{option.label}</span>
              {option.value !== "" && (
                <span className="shrink-0 text-xs text-ink-muted tabular-nums">
                  {option.count}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
