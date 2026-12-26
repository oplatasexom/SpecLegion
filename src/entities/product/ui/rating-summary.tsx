import type { ReviewSummary } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";
import { formatRating, formatReviewCount } from "@/shared/lib/format";
import { Rating } from "@/shared/ui/rating";

export function RatingSummary({
  summary,
  className,
}: {
  summary: ReviewSummary;
  className?: string;
}) {
  const peak = Math.max(...summary.distribution.map((item) => item.count), 1);

  return (
    <div className={cn("flex flex-wrap items-start gap-8", className)}>
      <div>
        <p className="font-sans text-5xl font-bold text-brand-900">
          {formatRating(summary.value)}
        </p>
        <Rating value={summary.value} showValue={false} className="mt-2" />
        <p className="mt-2 text-sm text-ink-muted">
          {formatReviewCount(summary.count)}
        </p>
      </div>

      <ul className="min-w-[220px] flex-1 space-y-1.5">
        {summary.distribution.map((item) => (
          <li key={item.stars} className="flex items-center gap-3 text-sm">
            <span className="w-10 shrink-0 text-ink-muted">{item.stars} ★</span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-chip">
              <span
                className="block h-full rounded-full bg-star"
                style={{ width: `${Math.round((item.count / peak) * 100)}%` }}
              />
            </span>
            <span className="w-10 shrink-0 text-right text-ink-muted tabular-nums">
              {item.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
