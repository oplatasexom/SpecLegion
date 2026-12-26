"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

import { hasOwnPrices, selectVariants } from "@/shared/lib/product-variant";
import type { VariantGroup } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";
import { formatPrice } from "@/shared/lib/format";

export function VariantPicker({
  groups,
  className,
}: {
  groups: VariantGroup[];
  className?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const select = useCallback(
    (code: string, value: string) => {
      const next = new URLSearchParams(params);
      next.set(code, value);
      router.replace(`${pathname}?${next.toString()}`, { scroll: false });
    },
    [params, pathname, router],
  );

  if (groups.length === 0) return null;
  const selection = selectVariants(
    groups,
    Object.fromEntries(groups.map(({ code }) => [code, params.get(code) ?? undefined])),
  );

  return (
    <div className={cn("space-y-5", className)}>
      {groups.map((group) => {
        const selected = selection[group.code];
        const priced = hasOwnPrices(group);

        return (
          <fieldset key={group.code}>
            <legend className="text-sm text-ink-muted">
              {group.title}:{" "}
              <span className="font-medium text-brand-900">
                {selected?.label ?? "—"}
              </span>
            </legend>

            <div className="mt-2 flex flex-wrap gap-2">
              {group.options.map((option) => {
                const active = option.value === selected?.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    disabled={!option.available}
                    onClick={() => select(group.code, option.value)}
                    className={cn(
                      "inline-flex min-w-12 flex-col items-center justify-center rounded-btn border px-3 py-1.5 text-sm transition-colors",
                      priced ? "h-14" : "h-10",
                      active
                        ? "border-brand-500 bg-brand-50 font-medium text-brand-900"
                        : "border-line bg-surface text-brand-900 hover:border-brand-500",
                      !option.available &&
                        "cursor-not-allowed text-ink-muted line-through opacity-60 hover:border-line",
                    )}
                  >
                    {option.label}
                    {priced && option.price && (
                      <span className="text-xs font-normal text-ink-muted">
                        {formatPrice(option.price)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
