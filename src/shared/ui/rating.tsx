import StarIcon from "@/shared/assets/icons/ui/star.svg";
import { cn } from "@/shared/lib/cn";
import { formatRating } from "@/shared/lib/format";

export function Rating({
  value,
  count,
  className,
  showValue = true,
}: {
  value: number;
  count?: number;
  className?: string;
  showValue?: boolean;
}) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const fill = Math.round(Math.max(0, Math.min(1, value - i)) * 100);
    return { key: i, fill };
  });

  const label =
    count === undefined
      ? `Рейтинг ${formatRating(value)} из 5`
      : `Рейтинг ${formatRating(value)} из 5 на основе ${count} отзывов`;

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <span className="inline-flex gap-0.5" role="img" aria-label={label}>
        {stars.map(({ key, fill }) => (
          <span key={key} className="relative inline-block size-3">
            <StarIcon className="absolute inset-0 size-3 text-line" aria-hidden />
            {fill > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill}%` }}
              >
                <StarIcon className="size-3 text-star" aria-hidden />
              </span>
            )}
          </span>
        ))}
      </span>

      {showValue && (
        <span aria-hidden className="text-sm font-medium">
          {formatRating(value)}
        </span>
      )}
    </div>
  );
}
