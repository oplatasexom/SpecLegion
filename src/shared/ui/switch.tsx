"use client";

import { useId } from "react";

import { cn } from "@/shared/lib/cn";

export function Switch({
  checked,
  onChange,
  label,
  error,
  children,
  className,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const id = useId();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-start gap-3">
        <label className="mt-0.5 shrink-0 cursor-pointer">
          <input
            type="checkbox"
            role="switch"
            checked={checked}
            onChange={(event) => onChange(event.target.checked)}
            aria-label={label}
            aria-describedby={`${id}-text${error ? ` ${id}-error` : ""}`}
            aria-invalid={error ? true : undefined}
            className="peer sr-only"
          />

          <span
            aria-hidden
            className={cn(
              "flex h-6 w-11 items-center rounded-full p-0.5 transition-colors",
              "peer-checked:bg-brand-500",
              "peer-checked:[&>span]:translate-x-5",
              "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500",
              error ? "bg-accent-500/40" : "bg-line",
            )}
          >
            <span className="size-5 rounded-full bg-surface shadow-sm transition-transform" />
          </span>
        </label>

        <p id={`${id}-text`} className="text-xs leading-relaxed text-ink-muted">
          {children}
        </p>
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs text-accent-500">
          {error}
        </p>
      )}
    </div>
  );
}
