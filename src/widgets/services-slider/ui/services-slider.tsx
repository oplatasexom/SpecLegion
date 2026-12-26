"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";

import type { Service } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { cn } from "@/shared/lib/cn";
import { Container } from "@/shared/ui/container";

export function ServicesSlider({ services }: { services: Service[] }) {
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

  if (services.length === 0) return null;

  return (
    <section
      aria-labelledby="services-heading"
      aria-roledescription="carousel"
      className="py-12 lg:py-16"
    >
      <h2 id="services-heading" className="sr-only">
        Услуги компании
      </h2>

      <Container className="3xl:pr-0">
        <div className="overflow-hidden" ref={emblaRef}>
          <ul className="flex gap-5">
            {services.map((service, index) => (
              <li
                key={service.id}
                aria-roledescription="slide"
                aria-label={`${index + 1} из ${services.length}`}
                className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_55%] lg:flex-[0_0_30%]"
              >
                <Link
                  href={routes.service(service.slug)}
                  className="group relative flex h-[200px] items-end overflow-hidden rounded-card"
                >
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 55vw, 30vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/35 to-transparent" />

                  <span className="relative flex w-full items-end justify-between gap-4 p-5">
                    <span className="text-lg font-semibold text-white">
                      {service.title}
                    </span>
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white transition-colors group-hover:bg-brand-600">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="size-5"
                        aria-hidden
                      >
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          {(
            [
              [
                "Предыдущие услуги",
                canPrev,
                () => emblaApi?.scrollPrev(),
                "M19 12H5M11 18l-6-6 6-6",
              ],
              [
                "Следующие услуги",
                canNext,
                () => emblaApi?.scrollNext(),
                "M5 12h14M13 6l6 6-6 6",
              ],
            ] as const
          ).map(([label, enabled, onClick, path]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!enabled}
              onClick={onClick}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-brand-900 transition-colors",
                enabled ? "hover:border-brand-500 hover:text-brand-500" : "opacity-40",
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
                <path
                  d={path}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
