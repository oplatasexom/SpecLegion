"use client";

import { useState } from "react";

import type { ProductSummary } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";
import { InteractiveProductCard } from "@/widgets/product-card/ui/interactive-product-card";

const PER_ROW = 5;

export function ProductShowcase({
  id,
  title,
  products,
  total,
  initialRows = 1,
}: {
  id: string;
  title: string;
  products: ProductSummary[];
  total: number;
  initialRows?: number;
}) {
  const initial = PER_ROW * initialRows;
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? products : products.slice(0, initial);
  const hiddenCount = products.length - initial;

  if (products.length === 0) return null;

  return (
    <section aria-labelledby={`${id}-heading`} className="py-12 lg:py-16">
      <Container>
        <SectionHeading id={`${id}-heading`}>{title}</SectionHeading>

        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {visible.map((product) => (
            <li key={product.id} className="min-w-0">
              <InteractiveProductCard product={product} />
            </li>
          ))}
        </ul>

        {!expanded && hiddenCount > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex h-11 items-center rounded-full border border-line bg-surface px-6 text-sm font-medium text-brand-900 transition-colors hover:border-brand-500 hover:text-brand-500"
            >
              Загрузить ещё
              <span className="sr-only">
                {" "}
                — ещё {hiddenCount} из {total} товаров
              </span>
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
