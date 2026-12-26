"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useCartCount } from "@/features/cart/model/cart-store";
import { useCollectionCount, useFavorites } from "@/features/collections/model/stores";
import HomeIcon from "@/shared/assets/icons/ui/home.svg";
import CatalogIcon from "@/shared/assets/icons/ui/catalog.svg";
import CartIcon from "@/shared/assets/icons/ui/cart.svg";
import HeartIcon from "@/shared/assets/icons/ui/heart.svg";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { CounterBadge } from "@/shared/ui/counter-badge";

export function MobileNav() {
  const pathname = usePathname();
  const items = [
    { label: "Главная", href: routes.home(), Icon: HomeIcon },
    { label: "Каталог", href: routes.catalog(), Icon: CatalogIcon },
    {
      label: "Избранное",
      href: routes.favorites(),
      Icon: HeartIcon,
      count: useCollectionCount(useFavorites),
    },
    { label: "Корзина", href: routes.cart(), Icon: CartIcon, count: useCartCount() },
  ];
  return (
    <nav
      aria-label="Мобильная навигация"
      className="fixed inset-x-0 bottom-0 z-40 grid h-mobile-nav grid-cols-4 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      {items.map(({ label, href, Icon, count }) => {
        const active =
          pathname === href ||
          (href === routes.catalog() && pathname.startsWith(href + "/"));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            aria-label={label}
            className={cn(
              "flex flex-col items-center justify-center gap-1 text-xs font-medium",
              active ? "text-brand-600" : "text-brand-900",
            )}
          >
            <span className="relative" aria-hidden>
              <Icon className="size-6" />
              {count != null && count > 0 && (
                <CounterBadge count={count} className="-top-1 -right-3" />
              )}
            </span>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
