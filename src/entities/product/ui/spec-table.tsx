import type { SpecGroup } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";

export function SpecTable({
  groups,
  columns = 1,
  className,
}: {
  groups: SpecGroup[];
  columns?: 1 | 2;
  className?: string;
}) {
  if (groups.length === 0) return null;

  return (
    <div
      className={cn(
        "gap-x-12 gap-y-8",
        columns === 2 ? "columns-1 lg:columns-2" : "flex flex-col",
        className,
      )}
    >
      {groups.map((group) => (
        <section
          key={group.title}
          className={cn(columns === 2 && "mb-8 break-inside-avoid")}
        >
          <h3 className="text-base font-semibold text-brand-900">{group.title}</h3>

          <dl className="mt-3 space-y-2">
            {group.items.map((item) => (
              <div key={item.label} className="flex items-baseline gap-2 text-sm">
                <dt className="shrink-0 text-ink-muted">{item.label}</dt>
                <span
                  aria-hidden
                  className="mb-1 min-w-6 grow border-b border-dotted border-line"
                />
                <dd className="shrink-0 text-right text-brand-900">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
