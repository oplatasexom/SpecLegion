"use client";

import { cn } from "@/shared/lib/cn";

const thumb = [
  "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none",
  "[&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:cursor-grab",
  "[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2",
  "[&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-brand-500",
  "[&::-webkit-slider-thumb]:shadow-[0_1px_4px_rgba(38,64,101,0.35)]",
  "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-4",
  "[&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-full",
  "[&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white",
  "[&::-moz-range-thumb]:bg-brand-500",
].join(" ");

const track =
  "pointer-events-none absolute inset-x-0 top-1/2 h-5 w-full -translate-y-1/2 appearance-none bg-transparent outline-none";

export function RangeSlider({
  min,
  max,
  from,
  to,
  step = 1,
  labelFrom = "Цена от",
  labelTo = "Цена до",
  format = String,
  onChange,
  onCommit,
  className,
}: {
  min: number;
  max: number;
  from: number;
  to: number;
  step?: number;
  labelFrom?: string;
  labelTo?: string;
  format?: (value: number) => string;
  onChange: (next: { from: number; to: number }) => void;
  onCommit?: () => void;
  className?: string;
}) {
  const span = Math.max(max - min, 1);
  const percent = (value: number) =>
    Math.min(Math.max(((value - min) / span) * 100, 0), 100);

  const fromPercent = percent(from);
  const toPercent = percent(to);

  const fromOnTop = from > (min + max) / 2;

  const commit = onCommit ? { onPointerUp: onCommit, onKeyUp: onCommit } : {};

  return (
    <div className={cn("select-none", className)}>
      <div className="relative h-8">
        {(
          [
            [fromPercent, from],
            [toPercent, to],
          ] as const
        ).map(([left, value], index) => (
          <span
            key={index}
            aria-hidden
            style={{ left: `${left}%` }}
            className="absolute top-0 -translate-x-1/2 rounded-chip bg-brand-900 px-2 py-1 text-xs font-medium whitespace-nowrap text-white"
          >
            {format(value)}
          </span>
        ))}
      </div>

      <div className="relative h-5">
        <span
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line"
        />
        <span
          aria-hidden
          style={{ left: `${fromPercent}%`, width: `${toPercent - fromPercent}%` }}
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-brand-500"
        />

        <input
          type="range"
          aria-label={labelFrom}
          min={min}
          max={max}
          step={step}
          value={from}
          onChange={(event) =>
            onChange({ from: Math.min(Number(event.target.value), to), to })
          }
          {...commit}
          style={{ zIndex: fromOnTop ? 5 : 3 }}
          className={cn(track, thumb)}
        />

        <input
          type="range"
          aria-label={labelTo}
          min={min}
          max={max}
          step={step}
          value={to}
          onChange={(event) =>
            onChange({ from, to: Math.max(Number(event.target.value), from) })
          }
          {...commit}
          style={{ zIndex: 4 }}
          className={cn(track, thumb)}
        />
      </div>
    </div>
  );
}
