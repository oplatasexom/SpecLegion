import Link from "next/link";

import { ReviewCard } from "@/entities/review/ui/review-card";
import type { Review } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatReviewCount } from "@/shared/lib/format";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

export function Reviews({ reviews, total }: { reviews: Review[]; total: number }) {
  if (reviews.length === 0) return null;

  return (
    <section aria-labelledby="reviews-heading" className="py-12 lg:py-16">
      <Container>
        <div className="rounded-card bg-surface p-5 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionHeading id="reviews-heading">О нас пишут</SectionHeading>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href={routes.companyReviews()}
                className="inline-flex h-10 items-center rounded-full border border-line px-5 text-sm font-medium text-brand-900 transition-colors hover:border-brand-500 hover:text-brand-500"
              >
                Написать отзыв
              </Link>

              <Link
                href={routes.companyReviews()}
                className="text-sm text-ink-muted transition-colors hover:text-brand-500"
              >
                Все отзывы · {formatReviewCount(total)}
              </Link>
            </div>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <li key={review.id} className="min-w-0">
                <ReviewCard review={review} clamp />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
