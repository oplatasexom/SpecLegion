"use client";

import { useId, useState } from "react";

import MinusIcon from "@/shared/assets/icons/actions/minus.svg";
import PlusIcon from "@/shared/assets/icons/actions/plus.svg";
import { cn } from "@/shared/lib/cn";

const sizes = {
  sm: { box: "h-9", button: "size-9", icon: "size-3.5", input: "w-10 text-sm" },
  md: { box: "h-11", button: "size-11", icon: "size-4", input: "w-12 text-base" },
  lg: { box: "h-14", button: "size-14", icon: "size-5", input: "flex-1 text-lg" },
} as const;

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  size = "md",
  label = "Количество",
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number | null;
  size?: keyof typeof sizes;
  label?: string;
  className?: string;
}) {
  const inputId = useId();
  const style = sizes[size];

  const ceiling = max ?? Number.MAX_SAFE_INTEGER;
  const [draft, setDraft] = useState(String(value));

  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setDraft(String(value));
  }

  const clamp = (next: number) => Math.min(Math.max(next, min), ceiling);

  const commit = (raw: string) => {
    const parsed = Number.parseInt(raw, 10);
    const next = Number.isNaN(parsed) ? value : clamp(parsed);

    setDraft(String(next));
    if (next !== value) onChange(next);
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-btn border border-line bg-surface",
        style.box,
        className,
      )}
    >
      <button
        type="button"
        aria-label="Убавить количество"
        disabled={value <= min}
        onClick={() => onChange(clamp(value - 1))}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-l-btn text-brand-900 transition-colors",
          "hover:text-brand-500 disabled:pointer-events-none disabled:text-ink-muted/50",
          style.button,
        )}
      >
        <MinusIcon className={style.icon} aria-hidden />
      </button>

      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <input
        id={inputId}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        value={draft}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
        onBlur={(event) => commit(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            event.currentTarget.blur();
          }
        }}
        className={cn(
          "h-full border-x border-line bg-transparent text-center font-semibold text-brand-900 tabular-nums outline-none",
          style.input,
        )}
      />

      <button
        type="button"
        aria-label="Добавить количество"
        disabled={value >= ceiling}
        onClick={() => onChange(clamp(value + 1))}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-r-btn text-brand-900 transition-colors",
          "hover:text-brand-500 disabled:pointer-events-none disabled:text-ink-muted/50",
          style.button,
        )}
      >
        <PlusIcon className={style.icon} aria-hidden />
      </button>
    </div>
  );
}
