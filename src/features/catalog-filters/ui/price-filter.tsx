"use client";

import { useState } from "react";

import type { PriceRange } from "@/shared/api/types";
import { RangeSlider } from "@/shared/ui/range-slider";

import { useCatalogFilters } from "../model/use-catalog-filters";

const number = new Intl.NumberFormat("ru-RU");

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function PriceFilter({ range }: { range: PriceRange }) {
  const { params, apply } = useCatalogFilters();

  const fromUrl = Number(params.get("priceMin") ?? range.min);
  const toUrl = Number(params.get("priceMax") ?? range.max);

  const [value, setValue] = useState({
    from: clamp(fromUrl, range.min, range.max),
    to: clamp(toUrl, range.min, range.max),
  });

  const seedKey = `${range.min}-${range.max}-${fromUrl}-${toUrl}`;
  const [seed, setSeed] = useState(seedKey);
  if (seed !== seedKey) {
    setSeed(seedKey);
    setValue({
      from: clamp(fromUrl, range.min, range.max),
      to: clamp(toUrl, range.min, range.max),
    });
  }

  function commit(next = value) {
    apply(
      {
        priceMin: next.from > range.min ? String(next.from) : null,
        priceMax: next.to < range.max ? String(next.to) : null,
      },
      { history: "replace" },
    );
  }

  function editField(field: "from" | "to", raw: string) {
    const parsed = Number(raw.replace(/\s/g, ""));
    if (!Number.isFinite(parsed)) return;
    setValue((current) => ({ ...current, [field]: parsed }));
  }

  function commitField() {
    const from = clamp(Math.min(value.from, value.to), range.min, range.max);
    const to = clamp(Math.max(value.from, value.to), range.min, range.max);
    setValue({ from, to });
    commit({ from, to });
  }

  const field =
    "h-10 w-full rounded-btn border border-line bg-surface px-3 text-sm text-brand-900 transition-colors outline-none hover:border-brand-500 focus-visible:border-brand-500";

  return (
    <div>
      <p className="text-sm font-semibold text-brand-900">Цена</p>

      <RangeSlider
        className="mt-3"
        min={range.min}
        max={range.max}
        from={value.from}
        to={value.to}
        step={10}
        format={(amount) => number.format(amount)}
        onChange={setValue}
        onCommit={() => commit()}
      />

      <div className="mt-3 flex items-center gap-3">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Цена от, ₽</span>
          <input
            type="text"
            inputMode="numeric"
            name="priceMin"
            value={value.from}
            onChange={(event) => editField("from", event.target.value)}
            onBlur={commitField}
            onKeyDown={(event) => event.key === "Enter" && commitField()}
            className={field}
          />
        </label>

        <label className="min-w-0 flex-1">
          <span className="sr-only">Цена до, ₽</span>
          <input
            type="text"
            inputMode="numeric"
            name="priceMax"
            value={value.to}
            onChange={(event) => editField("to", event.target.value)}
            onBlur={commitField}
            onKeyDown={(event) => event.key === "Enter" && commitField()}
            className={field}
          />
        </label>
      </div>
    </div>
  );
}
