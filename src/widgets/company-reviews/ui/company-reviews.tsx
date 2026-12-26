import { ReviewCard } from "@/entities/review/ui/review-card";
import { LeaveCompanyReview } from "@/features/company-review/ui/leave-company-review";
import type { ReviewList } from "@/shared/api/types";
import { formatReviewCount } from "@/shared/lib/format";
import { Rating } from "@/shared/ui/rating";

export function CompanyReviews({ reviews }: { reviews: ReviewList }) {
  return (
    <section aria-labelledby="company-reviews-heading">
      <h2 id="company-reviews-heading" className="sr-only">
        Отзывы о компании
      </h2>

      <div className="flex flex-wrap items-center justify-between gap-4">
        {reviews.total > 0 ? (
          <p className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
            <Rating value={reviews.rating.value} count={reviews.rating.count} />
            <span>{formatReviewCount(reviews.total)}</span>
          </p>
        ) : (
          <p className="text-sm text-ink-muted">
            Отзывов пока нет — ваш станет первым.
          </p>
        )}

        <LeaveCompanyReview />
      </div>

      {reviews.items.length > 0 && (
        <ul className="mt-6 grid gap-5 lg:grid-cols-2">
          {reviews.items.map((review) => (
            <li key={review.id} className="min-w-0">
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
