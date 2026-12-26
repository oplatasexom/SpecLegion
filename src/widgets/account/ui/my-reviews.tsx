import Image from "next/image";
import Link from "next/link";

import type { UserReview } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatDate } from "@/shared/lib/format";
import { Rating } from "@/shared/ui/rating";

export function MyReviews({ reviews }: { reviews: UserReview[] }) {
  return (
    <ul className="space-y-4">
      {reviews.map((review) => (
        <li key={review.id}>
          <article className="rounded-card border border-line bg-surface p-4 sm:p-5">
            <div className="flex gap-3 border-b border-line pb-4 sm:gap-4">
              <Link
                href={routes.product(review.product.slug)}
                className="relative size-16 shrink-0 overflow-hidden rounded-chip bg-canvas"
              >
                <Image
                  src={review.product.images[0]!}
                  alt={review.product.title}
                  fill
                  sizes="64px"
                  className="object-contain p-1"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <h2 className="line-clamp-2 text-sm text-brand-900">
                  <Link
                    href={routes.product(review.product.slug)}
                    className="transition-colors hover:text-brand-500"
                  >
                    {review.product.title}
                  </Link>
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Арт. {review.product.article}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
              <Rating value={review.rating} />
              <span className="text-xs text-ink-muted">
                {formatDate(review.publishedAt)}
              </span>
            </div>

            <p className="mt-3 text-sm text-brand-900">{review.text}</p>

            {review.pros && (
              <p className="mt-2 text-sm">
                <span className="text-ink-muted">Достоинства: </span>
                <span className="text-brand-900">{review.pros}</span>
              </p>
            )}

            {review.cons && (
              <p className="mt-1 text-sm">
                <span className="text-ink-muted">Недостатки: </span>
                <span className="text-brand-900">{review.cons}</span>
              </p>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
}
