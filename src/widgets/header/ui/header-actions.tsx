"use client";

import { useCartCount } from "@/features/cart/model/cart-store";
import {
  useBookmarks,
  useCollectionCount,
  useFavorites,
} from "@/features/collections/model/stores";
import BookmarksIcon from "@/shared/assets/icons/ui/bookmarks.svg";
import CartIcon from "@/shared/assets/icons/ui/cart.svg";
import HeartIcon from "@/shared/assets/icons/ui/heart.svg";
import { routes } from "@/shared/config/routes";
import { CounterBadge } from "@/shared/ui/counter-badge";
import { IconButton } from "@/shared/ui/icon-button";

export function HeaderActions({ className }: { className?: string }) {
  const favorites = useCollectionCount(useFavorites);
  const bookmarks = useCollectionCount(useBookmarks);
  const cart = useCartCount();

  const items = [
    { href: routes.favorites(), label: "Избранное", Icon: HeartIcon, count: favorites },
    { href: routes.bookmarks(), label: "Закладки", Icon: BookmarksIcon, count: bookmarks },
    { href: routes.cart(), label: "Корзина", Icon: CartIcon, count: cart },
  ];

  return (
    <div className={className}>
      {items.map(({ href, label, Icon, count }) => (
        <IconButton key={label} href={href} label={label}>
          <Icon aria-hidden />
          <CounterBadge count={count} />
        </IconButton>
      ))}
    </div>
  );
}
