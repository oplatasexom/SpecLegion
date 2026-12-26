"use client";

import { useId, useRef } from "react";

import { cn } from "@/shared/lib/cn";
import { formatFileSize } from "@/shared/lib/format";

export function FileInput({
  label,
  file,
  onChange,
  accept,
  hint,
  error,
  className,
}: {
  label: string;
  file: File | null;
  onChange: (file: File | null) => void;
  accept?: string;
  hint?: string;
  error?: string;
  className?: string;
}) {
  const id = useId();
  const ref = useRef<HTMLInputElement>(null);

  function clear() {
    if (ref.current) ref.current.value = "";
    onChange(null);
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-sm text-ink-muted">{label}</span>

      <input
        ref={ref}
        id={id}
        type="file"
        accept={accept}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        aria-invalid={error ? true : undefined}
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        className="peer sr-only"
      />

      {file ? (
        <div className="flex items-center gap-3 rounded-btn border border-line bg-surface px-3.5 py-2.5">
          <ClipIcon />

          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm text-brand-900">{file.name}</span>
            <span className="block text-xs text-ink-muted">
              {formatFileSize(file.size)}
            </span>
          </span>

          <button
            type="button"
            onClick={clear}
            className="shrink-0 text-xs text-ink-muted underline transition-colors hover:text-accent-500"
          >
            Убрать
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          className={cn(
            "flex cursor-pointer items-center gap-3 rounded-btn border border-dashed bg-surface px-3.5 py-2.5 transition-colors",
            "peer-focus-visible:border-brand-500 hover:border-brand-500",
            "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-500",
            error ? "border-accent-500" : "border-line",
          )}
        >
          <ClipIcon />
          <span className="text-sm text-ink-muted">Выберите файл</span>
        </label>
      )}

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

function ClipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-5 text-ink-muted">
      <path
        d="M8 12.5V7.5a4 4 0 0 1 8 0v9a2.5 2.5 0 0 1-5 0v-8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
