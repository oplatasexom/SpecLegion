import type { Review } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";
import { formatFileSize } from "@/shared/lib/format";
import { Rating } from "@/shared/ui/rating";

function formatPublished(iso: string): { time: string; date: string } {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
    date: `${pad(d.getDate())}:${pad(d.getMonth() + 1)}:${d.getFullYear()}`,
  };
}

export function ReviewCard({
  review,
  clamp = false,
}: {
  review: Review;
  clamp?: boolean;
}) {
  const { time, date } = formatPublished(review.publishedAt);

  return (
    <article className="flex h-full flex-col rounded-card border border-line bg-canvas p-4">
      <p className="text-xs text-ink-muted">{review.company ?? "Частный покупатель"}</p>

      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="flex gap-3 text-xs text-ink-muted">
          <time dateTime={review.publishedAt}>{time}</time>
          <span>{date}</span>
        </p>

        <Rating value={review.rating} showValue={false} />
      </div>

      <p className="mt-3 flex items-center gap-2">
        <svg viewBox="0 0 24 24" aria-hidden className="size-5 shrink-0 text-brand-900">
          <path
            fill="currentColor"
            d="M9.5 5.5c-3 1.4-4.9 4-4.9 7.2 0 2.1 1.3 3.6 3.2 3.6 1.7 0 2.9-1.2 2.9-2.8 0-1.5-1-2.6-2.5-2.7.3-1.5 1.6-2.9 3.2-3.6L9.5 5.5Zm7.6 0c-3 1.4-4.9 4-4.9 7.2 0 2.1 1.3 3.6 3.2 3.6 1.7 0 2.9-1.2 2.9-2.8 0-1.5-1-2.6-2.5-2.7.3-1.5 1.6-2.9 3.2-3.6l-1.9-1.7Z"
          />
        </svg>
        <span className="font-semibold text-brand-500">{review.author}</span>
      </p>

      <p
        className={cn(
          "mt-3 text-sm leading-relaxed text-brand-900",
          clamp && "line-clamp-6",
        )}
      >
        {review.text}
      </p>

      {review.attachment && (
        <p className="mt-3 inline-flex items-center gap-2 text-xs text-ink-muted">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-4">
            <path
              d="M8 12.5V7.5a4 4 0 0 1 8 0v9a2.5 2.5 0 0 1-5 0v-8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="min-w-0 truncate">
            {review.attachment.name} · {formatFileSize(review.attachment.size)}
          </span>
        </p>
      )}

      {review.url && (
        <a
          href={review.url}
          target="_blank"
          rel="noreferrer"
          className="mt-auto pt-4 text-sm text-ink-muted transition-colors hover:text-brand-500"
        >
          Отзыв полностью
        </a>
      )}
    </article>
  );
}
