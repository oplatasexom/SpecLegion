import Link from "next/link";

import { cn } from "@/shared/lib/cn";

const GAP = "gap" as const;

type Slot = number | typeof GAP;

export function buildPageList(
  current: number,
  total: number,
  { siblings = 1, boundaries = 2 }: { siblings?: number; boundaries?: number } = {},
): Slot[] {
  if (total <= 0) return [];

  const pages = new Set<number>();
  for (let page = 1; page <= Math.min(boundaries, total); page += 1) pages.add(page);
  for (let page = Math.max(total - boundaries + 1, 1); page <= total; page += 1) {
    pages.add(page);
  }
  for (
    let page = Math.max(current - siblings, 1);
    page <= Math.min(current + siblings, total);
    page += 1
  ) {
    pages.add(page);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const slots: Slot[] = [];

  for (const [index, page] of sorted.entries()) {
    const previous = sorted[index - 1];
    if (previous != null && page - previous === 2) slots.push(previous + 1);
    else if (previous != null && page - previous > 2) slots.push(GAP);
    slots.push(page);
  }

  return slots;
}

const cell = "inline-flex size-11 shrink-0 items-center justify-center rounded-full";

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
      <path
        d={back ? "M19 12H5M11 18l-6-6 6-6" : "M5 12h14M13 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pagination({
  page,
  totalPages,
  hrefFor,
  className,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
  className?: string;
}) {
  if (totalPages <= 1) return null;

  const slots = buildPageList(page, totalPages);

  return (
    <nav aria-label="Страницы каталога" className={className}>
      <ul className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
        <li>
          {page > 1 ? (
            <Link
              href={hrefFor(page - 1)}
              rel="prev"
              aria-label="Предыдущая страница"
              className={cn(
                cell,
                "text-brand-900 transition-colors hover:text-brand-500",
              )}
            >
              <Arrow back />
            </Link>
          ) : (
            <span aria-hidden className={cn(cell, "text-line")}>
              <Arrow back />
            </span>
          )}
        </li>

        {slots.map((slot, index) =>
          slot === GAP ? (
            <li key={`gap-${index}`} aria-hidden className={cn(cell, "text-ink-muted")}>
              …
            </li>
          ) : (
            <li key={slot}>
              <Link
                href={hrefFor(slot)}
                aria-label={`Страница ${slot}`}
                aria-current={slot === page ? "page" : undefined}
                className={cn(
                  cell,
                  "text-sm font-medium transition-colors",
                  slot === page
                    ? "border border-brand-500 text-brand-900"
                    : "text-ink-muted hover:text-brand-500",
                )}
              >
                {slot}
              </Link>
            </li>
          ),
        )}

        <li>
          {page < totalPages ? (
            <Link
              href={hrefFor(page + 1)}
              rel="next"
              aria-label="Следующая страница"
              className={cn(
                cell,
                "bg-accent-500 text-white transition-colors hover:bg-accent-600",
              )}
            >
              <Arrow />
            </Link>
          ) : (
            <span aria-hidden className={cn(cell, "bg-line text-white")}>
              <Arrow />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
