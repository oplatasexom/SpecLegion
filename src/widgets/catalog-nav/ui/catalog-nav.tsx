"use client";

import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";

import { CategoryIcon } from "@/entities/category/ui/category-icon";
import type { Category } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Container } from "@/shared/ui/container";

export function CatalogNav({
  categories,
  activeSlug,
}: {
  categories: Category[];
  activeSlug?: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", onChange).on("reInit", onChange);
      return () => {
        emblaApi.off("select", onChange).off("reInit", onChange);
      };
    },
    [emblaApi],
  );

  const selected = useSyncExternalStore(
    subscribe,
    () => emblaApi?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const snapCount = useSyncExternalStore(
    subscribe,
    () => emblaApi?.scrollSnapList().length ?? 0,
    () => 0,
  );
  const canPrev = useSyncExternalStore(
    subscribe,
    () => emblaApi?.canScrollPrev() ?? false,
    () => false,
  );
  const canNext = useSyncExternalStore(
    subscribe,
    () => emblaApi?.canScrollNext() ?? false,
    () => false,
  );

  if (categories.length === 0) return null;

  return (
    <nav aria-label="Разделы каталога" className="relative">
      <Container>
        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <ul className="flex gap-3">
              {categories.map((category) => {
                const active = category.slug === activeSlug;

                return (
                  <li key={category.id} className="min-w-0 shrink-0">
                    <Link
                      href={routes.catalog(category.slug)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex h-14 items-center gap-3 rounded-full bg-surface py-2 pr-5 pl-2 transition-colors",
                        active
                          ? "ring-1 ring-brand-500 ring-inset"
                          : "hover:bg-brand-50",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-colors",
                          active
                            ? "bg-brand-500 text-white"
                            : "bg-canvas text-brand-900 group-hover:text-brand-500",
                        )}
                      >
                        <CategoryIcon name={category.icon} className="size-6" />
                      </span>

                      <span className="max-w-[10rem] text-sm leading-tight font-medium text-brand-900">
                        {category.title}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {(
            [
              ["Предыдущие разделы", canPrev, () => emblaApi?.scrollPrev(), true],
              ["Следующие разделы", canNext, () => emblaApi?.scrollNext(), false],
            ] as const
          ).map(([label, enabled, onClick, back]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!enabled}
              onClick={onClick}
              className={cn(
                "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-brand-500 text-white shadow-md transition-opacity hover:bg-brand-600",
                back ? "-left-3" : "-right-3",
                enabled ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
                <path
                  d={back ? "M19 12H5M11 18l-6-6 6-6" : "M5 12h14M13 6l6 6-6 6"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ))}
        </div>

        {snapCount > 1 && (
          <div className="mt-4 flex justify-center gap-2">
            {Array.from({ length: snapCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Показать разделы, группа ${index + 1}`}
                aria-current={index === selected}
                onClick={() => emblaApi?.scrollTo(index)}
                className={cn(
                  "size-2 rounded-full transition-colors",
                  index === selected ? "bg-accent-500" : "bg-line hover:bg-brand-500",
                )}
              />
            ))}
          </div>
        )}
      </Container>
    </nav>
  );
}
