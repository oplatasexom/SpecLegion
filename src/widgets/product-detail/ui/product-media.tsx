"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/shared/lib/cn";

export function ProductMedia({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);

  const many = images.length > 1;
  const src = images[Math.min(active, images.length - 1)]!;

  const go = (index: number) => {
    setActive((index + images.length) % images.length);
    setOrigin(null);
  };

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row">
      {many && (
        <ul className="flex gap-2 overflow-x-auto lg:w-20 lg:flex-col lg:overflow-visible [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((image, index) => (
            <li key={`${image}-${index}`} className="shrink-0">
              <button
                type="button"
                aria-label={`Фото ${index + 1}`}
                aria-current={index === active}
                onClick={() => go(index)}
                onMouseEnter={() => go(index)}
                className={cn(
                  "relative block size-16 overflow-hidden rounded-btn border bg-surface transition-colors lg:size-20",
                  index === active
                    ? "border-brand-500"
                    : "border-line hover:border-brand-500",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="relative min-w-0 flex-1">
        <div
          className="group relative aspect-square overflow-hidden rounded-card border border-line bg-surface"
          onMouseMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            setOrigin({
              x: ((event.clientX - box.left) / box.width) * 100,
              y: ((event.clientY - box.top) / box.height) * 100,
            });
          }}
          onMouseLeave={() => setOrigin(null)}
        >
          <Image
            key={src}
            src={src}
            alt={active === 0 ? title : `${title} — фото ${active + 1}`}
            fill
            priority={active === 0}
            sizes="(max-width: 1024px) 92vw, 620px"
            className="object-contain p-6 transition-transform duration-200 ease-out"
            style={{
              transform: origin ? "scale(2)" : undefined,
              transformOrigin: origin ? `${origin.x}% ${origin.y}%` : undefined,
            }}
          />

          {many && (
            <>
              <button
                type="button"
                aria-label="Предыдущее фото"
                onClick={() => go(active - 1)}
                className="absolute top-1/2 left-2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-brand-900 shadow-sm transition-opacity hover:text-brand-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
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
                onClick={() => go(active + 1)}
                className="absolute top-1/2 right-2 z-10 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-brand-900 shadow-sm transition-opacity hover:text-brand-500 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
              >
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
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

        <p className="mt-2 hidden text-center text-xs text-ink-muted md:block">
          Наведите на фото, чтобы рассмотреть детали
        </p>
      </div>
    </div>
  );
}
