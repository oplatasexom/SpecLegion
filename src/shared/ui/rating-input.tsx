"use client";

import { useId, useState } from "react";

import StarIcon from "@/shared/assets/icons/ui/star.svg";

const LABELS = ["Плохо", "Так себе", "Нормально", "Хорошо", "Отлично"];

export function RatingInput({
  value,
  onChange,
  error,
}: {
  value: number;
  onChange: (value: number) => void;
  error?: string;
}) {
  const id = useId();
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  return (
    <fieldset
      aria-describedby={error ? `${id}-error` : undefined}
      aria-invalid={error ? true : undefined}
      className="flex flex-col gap-1.5"
    >
      <legend className="text-sm text-ink-muted">Ваша оценка</legend>

      <div className="flex items-center gap-2" onMouseLeave={() => setHovered(0)}>
        <div className="flex gap-1">
          {LABELS.map((label, index) => {
            const star = index + 1;

            return (
              <label
                key={star}
                onMouseEnter={() => setHovered(star)}
                className="cursor-pointer p-0.5"
              >
                <input
                  type="radio"
                  name={`rating-${id}`}
                  value={star}
                  checked={value === star}
                  onChange={() => onChange(star)}
                  onFocus={() => setHovered(star)}
                  onBlur={() => setHovered(0)}
                  className="peer sr-only"
                />
                <StarIcon
                  aria-hidden
                  className={`size-7 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-brand-500 ${
                    star <= shown ? "text-star" : "text-line"
                  }`}
                />
                <span className="sr-only">
                  {star} — {label}
                </span>
              </label>
            );
          })}
        </div>

        {shown > 0 && (
          <span className="text-sm text-ink-muted">{LABELS[shown - 1]}</span>
        )}
      </div>

      {error && (
        <p id={`${id}-error`} className="text-xs text-accent-500">
          {error}
        </p>
      )}
    </fieldset>
  );
}
