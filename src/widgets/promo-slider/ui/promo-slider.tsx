"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";

import type { PromoSlide } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";
import { useMediaQuery } from "@/shared/lib/use-media-query";
import { Container } from "@/shared/ui/container";

export function PromoSlider({ slides }: { slides: PromoSlide[] }) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", skipSnaps: false },
    reducedMotion ? [] : [Autoplay({ delay: 5000, stopOnInteraction: false })],
  );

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

  if (slides.length === 0) return null;

  return (
    <section aria-roledescription="carousel" aria-label="Акции и предложения">
      <Container>
        <div className="overflow-hidden" ref={emblaRef}>
          <ul className="flex gap-5">
            {slides.map((slide, index) => (
              <li
                key={slide.id}
                aria-roledescription="slide"
                aria-label={`${index + 1} из ${slides.length}`}
                className="min-w-0 flex-[0_0_100%] md:flex-[0_0_calc(50%-0.625rem)] lg:flex-[0_0_calc(33.333%-0.834rem)]"
              >
                <Link
                  href={slide.href}
                  className="group flex h-24 items-center gap-4 rounded-full bg-surface pr-4 pl-2 transition-colors hover:bg-brand-50"
                >
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-full bg-canvas">
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-contain object-bottom"
                    />
                  </span>

                  <span className="line-clamp-3 min-w-0 flex-1 text-sm font-medium text-brand-900">
                    {slide.title}
                  </span>

                  <span
                    aria-hidden
                    className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-900 text-white transition-colors group-hover:bg-brand-500"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="size-5">
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {snapCount > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: snapCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Слайд ${index + 1}`}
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
    </section>
  );
}
