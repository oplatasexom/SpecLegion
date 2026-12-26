"use client";

import BookmarksIcon from "@/shared/assets/icons/ui/bookmarks.svg";
import HeartIcon from "@/shared/assets/icons/ui/heart.svg";
import { cn } from "@/shared/lib/cn";

import { useBookmarks, useFavorites } from "../model/stores";

const config = {
  favorites: {
    store: useFavorites,
    Icon: HeartIcon,
    add: "Добавить в избранное",
    remove: "Убрать из избранного",
  },
  bookmarks: {
    store: useBookmarks,
    Icon: BookmarksIcon,
    add: "Добавить в закладки",
    remove: "Убрать из закладок",
  },
} as const;

const variants = {
  solid: {
    box: "size-14",
    icon: "size-6",
    idle: "bg-brand-900 text-white hover:bg-brand-500",
    active: "bg-accent-500 text-white hover:bg-accent-600",
  },
  card: {
    box: "size-9 shadow-sm",
    icon: "size-5",
    idle: "bg-surface text-brand-900 hover:text-brand-500",
    active: "bg-surface text-accent-500",
  },
  line: {
    box: "size-9 rounded-btn!",
    icon: "size-5",
    idle: "text-ink-muted hover:bg-canvas hover:text-brand-500",
    active: "text-accent-500 hover:bg-canvas",
  },
} as const;

export function CollectionToggle({
  kind,
  productId,
  variant = "solid",
  className,
}: {
  kind: keyof typeof config;
  productId: number;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const { store, Icon, add, remove } = config[kind];
  const active = store((s) => s.hydrated && s.ids.includes(productId));
  const toggle = store((s) => s.toggle);
  const style = variants[variant];

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? remove : add}
      title={active ? remove : add}
      onClick={() => toggle(productId)}
      className={cn(
        "inline-flex items-center justify-center rounded-full transition-colors",
        style.box,
        active ? style.active : style.idle,
        className,
      )}
    >
      <Icon className={style.icon} aria-hidden />
    </button>
  );
}
