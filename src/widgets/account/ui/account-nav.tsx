"use client";

import Link from "next/link";

import {
  useBookmarks,
  useCollectionCount,
  useFavorites,
} from "@/features/collections/model/stores";
import BoxIcon from "@/shared/assets/icons/actions/box.svg";
import ChevronIcon from "@/shared/assets/icons/actions/chevron-right.svg";
import ReviewsIcon from "@/shared/assets/icons/actions/reviews.svg";
import BookmarksIcon from "@/shared/assets/icons/ui/bookmarks.svg";
import HeartIcon from "@/shared/assets/icons/ui/heart.svg";
import { routes } from "@/shared/config/routes";

export function AccountNav({
  purchases,
  reviews,
}: {
  purchases: number;
  reviews: number;
}) {
  const favorites = useCollectionCount(useFavorites);
  const bookmarks = useCollectionCount(useBookmarks);

  const tiles = [
    { href: routes.favorites(), label: "Избранное", Icon: HeartIcon, count: favorites },
    { href: routes.purchases(), label: "Покупки", Icon: BoxIcon, count: purchases },
    {
      href: routes.myReviews(),
      label: "Мои отзывы",
      Icon: ReviewsIcon,
      count: reviews,
    },
    {
      href: routes.bookmarks(),
      label: "Закладки",
      Icon: BookmarksIcon,
      count: bookmarks,
    },
  ];

  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tiles.map(({ href, label, Icon, count }) => (
        <li key={label}>
          <Link
            href={href}
            className="group flex h-full items-center gap-3 rounded-card border border-line bg-surface p-4 transition-colors hover:border-brand-500"
          >
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
              <Icon className="size-5" aria-hidden />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-brand-900">{label}</span>
              <span className="block text-xs text-ink-muted tabular-nums">{count}</span>
            </span>

            <ChevronIcon
              className="size-4 shrink-0 text-ink-muted transition-colors group-hover:text-brand-500"
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
