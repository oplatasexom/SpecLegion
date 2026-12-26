import Arrow from "@/shared/assets/icons/ui/slider-arrow.svg";
import { cn } from "@/shared/lib/cn";

export function SliderArrow({
  direction,
  label,
  onClick,
  className,
}: {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "inline-flex size-10 items-center justify-center text-control transition-colors hover:text-brand-500 lg:size-12",
        className,
      )}
    >
      <Arrow
        aria-hidden
        className={cn("h-7 w-auto lg:h-9", direction === "prev" && "-scale-x-100")}
      />
    </button>
  );
}
