import type { Money } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";
import { formatDiscount, formatPrice } from "@/shared/lib/format";

export function ProductPrice({
  price,
  oldPrice,
  size = "md",
  className,
}: {
  price: Money;
  oldPrice?: Money | null;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1", className)}>
      <p
        className={cn(
          "font-sans font-bold whitespace-nowrap text-brand-900",
          size === "lg" ? "text-3xl lg:text-4xl" : "text-xl",
        )}
      >
        {formatPrice(price)}
      </p>

      {oldPrice && (
        <>
          <p
            className={cn(
              "whitespace-nowrap text-ink-muted line-through",
              size === "lg" ? "text-lg" : "text-sm",
            )}
          >
            {formatPrice(oldPrice)}
          </p>
          <p className="rounded-chip bg-accent-500 px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-white">
            {formatDiscount(price, oldPrice)}
          </p>
        </>
      )}
    </div>
  );
}
