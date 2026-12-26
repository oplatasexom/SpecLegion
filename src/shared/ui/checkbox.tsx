"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/shared/lib/cn";

export function Checkbox({
  label,
  count,
  hideLabel = false,
  indeterminate = false,
  className,
  ...input
}: {
  label: React.ReactNode;
  count?: number;
  hideLabel?: boolean;
  indeterminate?: boolean;
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "className">) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      className={cn(
        "group flex items-center gap-2.5 py-1.5 text-sm",
        input.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        className,
      )}
    >
      <input ref={ref} type="checkbox" className="peer sr-only" {...input} />

      <span
        aria-hidden
        className={cn(
          "relative inline-flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface text-white transition-colors",
          "peer-checked:border-brand-500 peer-checked:bg-brand-500",
          "peer-checked:[&>svg]:opacity-100",
          "peer-indeterminate:border-brand-500 peer-indeterminate:bg-brand-500",
          "peer-indeterminate:[&>span]:opacity-100",
          "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500",
          "group-hover:border-brand-500",
        )}
      >
        <svg viewBox="0 0 16 16" fill="none" className="size-3 opacity-0">
          <path
            d="M3 8.5l3.2 3.2L13 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span className="absolute h-0.5 w-2.5 rounded-full bg-current opacity-0" />
      </span>

      <span
        className={cn(
          "min-w-0 flex-1 text-brand-900",
          hideLabel && "sr-only",
        )}
      >
        {label}
      </span>

      {count != null && (
        <span className="shrink-0 text-xs text-ink-muted tabular-nums">{count}</span>
      )}
    </label>
  );
}
