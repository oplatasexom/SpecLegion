"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";

import { useMediaQuery } from "./use-media-query";

export function useSlider({ delay = 6000 }: { delay?: number } = {}) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [ref, api] = useEmblaCarousel(
    { loop: true, align: "start" },
    reducedMotion ? [] : [Autoplay({ delay, stopOnInteraction: true })],
  );

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  return { ref, scrollPrev, scrollNext };
}
