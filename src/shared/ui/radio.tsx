import { cn } from "@/shared/lib/cn";

export function Radio({
  label,
  count,
  className,
  ...input
}: {
  label: React.ReactNode;
  count?: number;
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "className">) {
  return (
    <label
      className={cn(
        "group flex items-center gap-2.5 py-1.5 text-sm",
        input.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className,
      )}
    >
      <input type="radio" className="peer sr-only" {...input} />

      <span
        aria-hidden
        className={cn(
          "inline-flex size-[18px] shrink-0 items-center justify-center rounded-full border border-line bg-surface transition-colors",
          "after:size-2.5 after:rounded-full after:bg-brand-500 after:opacity-0 after:transition-opacity after:content-['']",
          "peer-checked:border-brand-500 peer-checked:after:opacity-100",
          "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500",
          "group-hover:border-brand-500",
        )}
      />

      <span className="min-w-0 flex-1 text-brand-900">{label}</span>

      {count != null && (
        <span className="shrink-0 text-xs text-ink-muted tabular-nums">{count}</span>
      )}
    </label>
  );
}
