import type { BadgeKind } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";

const kinds: Record<BadgeKind, string> = {
  stock: "bg-success-50 text-success-500",
  hit: "bg-success-500 text-white",
  recommended: "bg-brand-500 text-white",
  sale: "bg-accent-500 text-white",
  new: "bg-brand-50 text-brand-500",
  postpaid: "bg-brand-50 text-brand-900",
  limited: "bg-accent-500/10 text-accent-600",
};

export function Badge({
  kind,
  children,
  className,
}: {
  kind: BadgeKind;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-chip px-2.5 text-xs font-medium whitespace-nowrap",
        kinds[kind],
        className,
      )}
    >
      {children}
    </span>
  );
}
