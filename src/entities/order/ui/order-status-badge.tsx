import type { OrderStatus } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";

const styles: Record<OrderStatus, string> = {
  created: "bg-chip text-ink-muted",
  packing: "bg-brand-50 text-brand-500",
  "in-transit": "bg-accent-500/10 text-accent-600",
  "at-pickup": "bg-success-50 text-success-500",
  delivered: "bg-success-50 text-success-500",
  cancelled: "bg-chip text-ink-muted line-through",
};

export function OrderStatusBadge({
  status,
  label,
  className,
}: {
  status: OrderStatus;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center rounded-chip px-2.5 text-xs font-medium whitespace-nowrap",
        styles[status],
        className,
      )}
    >
      {label}
    </span>
  );
}
