"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { cn } from "@/shared/lib/cn";

const arrowBase =
  "absolute top-1/2 z-20 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-brand-900 shadow-sm transition-opacity hover:text-brand-500";

const arrowVisible =
  "md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100";

const arrowHidden =
  "pointer-events-none opacity-0 md:group-hover:opacity-0 md:group-focus-within:opacity-0";

export function ProductGallery({
  images,
  alt,
  href,
  className,
}: {
  images: string[];
  alt: string;
  href?: string;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    setActive((prev) => (prev === index ? prev : index));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const clamped = Math.max(0, Math.min(images.length - 1, index));
      setActive(clamped);
      if (!track) return;
      track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
    },
    [images.length],
  );

  const many = images.length > 1;

  return (
    <div className={className}>
      <div className="relative">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-btn [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, index) => {
            const picture = (
              <Image
                src={src}
                alt={href ? "" : index === 0 ? alt : `${alt} — фото ${index + 1}`}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
                className="object-contain"
              />
            );

            return (
              <div
                key={`${src}-${index}`}
                className="relative aspect-[3/4] w-full shrink-0 snap-start bg-canvas"
              >
                {href ? (
                  <Link
                    href={href}
                    aria-hidden
                    tabIndex={-1}
                    className="block size-full"
                    draggable={false}
                  >
                    {picture}
                  </Link>
                ) : (
                  picture
                )}
              </div>
            );
          })}
        </div>

        {many && (
          <>
            <button
              type="button"
              aria-label="Предыдущее фото"
              disabled={active === 0}
              onClick={() => goTo(active - 1)}
              className={cn(
                arrowBase,
                "left-1",
                active === 0 ? arrowHidden : arrowVisible,
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-4">
                <path
                  d="M15 6l-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Следующее фото"
              disabled={active === images.length - 1}
              onClick={() => goTo(active + 1)}
              className={cn(
                arrowBase,
                "right-1",
                active === images.length - 1 ? arrowHidden : arrowVisible,
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-4">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </>
        )}
      </div>

      {many && (
        <div className="mt-2 flex justify-center gap-1.5">
          {images.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              aria-label={`Фото ${index + 1}`}
              aria-current={index === active}
              onClick={() => goTo(index)}
              onMouseEnter={() => goTo(index)}
              className={cn(
                "size-1.5 rounded-full transition-colors",
                index === active ? "bg-accent-500" : "bg-line hover:bg-brand-500",
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
