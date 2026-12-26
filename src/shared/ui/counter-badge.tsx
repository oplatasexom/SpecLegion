import { cn } from "@/shared/lib/cn";

export function CounterBadge({
  count,
  className,
}: {
  count: number;
  className?: string;
}) {
  return (
    <span
      suppressHydrationWarning
      className={cn(
        "absolute -top-0.5 -right-0.5 inline-flex min-w-4 items-center justify-center rounded-full px-1 text-[10px] leading-4 font-medium",
        count > 0 ? "bg-accent-500 text-white" : "bg-brand-500 text-white",
        className,
      )}
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
