"use client";

import { cn } from "@/shared/lib/cn";
import { useSlider } from "@/shared/lib/use-slider";

import { SliderArrow } from "./slider-arrow";

export function Slider({
  label,
  count,
  children,
  className,
  prevClassName = "left-0",
  nextClassName = "right-0",
  delay,
}: {
  label: string;
  count: number;
  children: React.ReactNode;
  className?: string;
  prevClassName?: string;
  nextClassName?: string;
  delay?: number;
}) {
  const { ref, scrollPrev, scrollNext } = useSlider({ delay });

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative", className)}
    >
      <div className="overflow-hidden" ref={ref}>
        <ul className="flex">{children}</ul>
      </div>

      {count > 1 && (
        <>
          <SliderArrow
            direction="prev"
            label="Предыдущий слайд"
            onClick={scrollPrev}
            className={cn("absolute top-1/2 z-10 -translate-y-1/2", prevClassName)}
          />
          <SliderArrow
            direction="next"
            label="Следующий слайд"
            onClick={scrollNext}
            className={cn("absolute top-1/2 z-10 -translate-y-1/2", nextClassName)}
          />
        </>
      )}
    </div>
  );
}
