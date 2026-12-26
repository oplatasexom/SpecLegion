import type { ProductReview } from "@/shared/api/types";
import { formatDate } from "@/shared/lib/format";
import { Rating } from "@/shared/ui/rating";

export function ProductReviewCard({ review }: { review: ProductReview }) {
  return (
    <article className="rounded-card border border-line bg-surface p-5">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="font-medium text-brand-900">{review.author}</p>

        {review.verified && (
          <p className="inline-flex items-center gap-1 text-xs text-success-500">
            <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden>
              <path
                d="M3.5 8.4 6.4 11.3l6-6.6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Покупка подтверждена
          </p>
        )}

        <time dateTime={review.publishedAt} className="ml-auto text-xs text-ink-muted">
          {formatDate(review.publishedAt)}
        </time>
      </header>

      <Rating value={review.rating} showValue={false} className="mt-2" />

      <p className="mt-3 text-sm leading-relaxed text-ink">{review.text}</p>

      {(review.pros || review.cons) && (
        <dl className="mt-3 space-y-1 text-sm">
          {review.pros && (
            <div className="flex gap-2">
              <dt className="shrink-0 font-medium text-success-500">Достоинства:</dt>
              <dd className="text-ink">{review.pros}</dd>
            </div>
          )}
          {review.cons && (
            <div className="flex gap-2">
              <dt className="shrink-0 font-medium text-accent-500">Недостатки:</dt>
              <dd className="text-ink">{review.cons}</dd>
            </div>
          )}
        </dl>
      )}
    </article>
  );
}
