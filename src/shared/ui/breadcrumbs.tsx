import Link from "next/link";

import { cn } from "@/shared/lib/cn";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="Хлебные крошки" className={className}>
      <ol className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
        {items.map((item, index) => {
          const last = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="text-ink-muted transition-colors hover:text-brand-500"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={cn(
                    last
                      ? "inline-flex items-center rounded-chip bg-accent-500 px-2.5 py-1 font-medium text-white"
                      : "text-ink-muted",
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
