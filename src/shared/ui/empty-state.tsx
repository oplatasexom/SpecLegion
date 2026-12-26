import { cn } from "@/shared/lib/cn";

import { Button } from "./button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-card border border-line bg-surface px-6 py-14 text-center",
        className,
      )}
    >
      <Icon className="size-24 text-line" aria-hidden />

      <h2 className="mt-6 font-display text-xl text-brand-900 sm:text-2xl">{title}</h2>

      {description && (
        <p className="mt-2 max-w-md text-sm text-ink-muted">{description}</p>
      )}

      {action && (
        <Button href={action.href} className="mt-6">
          {action.label}
        </Button>
      )}
    </div>
  );
}
