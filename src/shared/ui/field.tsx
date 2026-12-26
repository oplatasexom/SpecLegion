"use client";

import { useId } from "react";

import { cn } from "@/shared/lib/cn";

export function Field({
  label,
  error,
  hint,
  className,
  ...input
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "className">) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm text-ink-muted">
        {label}
      </label>

      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "h-11 rounded-btn border bg-surface px-3.5 text-brand-900 transition-colors outline-none",
          "placeholder:text-ink-muted/70 focus:border-brand-500",
          error ? "border-accent-500" : "border-line",
        )}
        {...input}
      />

      {error ? (
        <p id={`${id}-error`} className="text-xs text-accent-500">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-ink-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
