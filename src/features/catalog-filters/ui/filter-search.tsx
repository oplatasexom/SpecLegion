"use client";

import { useEffect, useRef, useState } from "react";

import SearchIcon from "@/shared/assets/icons/ui/search.svg";

import { useCatalogFilters } from "../model/use-catalog-filters";

const DEBOUNCE_MS = 400;

export function FilterSearch() {
  const { params, apply } = useCatalogFilters();
  const fromUrl = params.get("q") ?? "";

  const [value, setValue] = useState(fromUrl);
  const [seed, setSeed] = useState(fromUrl);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  if (seed !== fromUrl) {
    setSeed(fromUrl);
    setValue(fromUrl);
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  function schedule(next: string) {
    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      apply({ q: next.trim() || null }, { history: "replace" });
    }, DEBOUNCE_MS);
  }

  function submitNow() {
    clearTimeout(timer.current);
    apply({ q: value.trim() || null }, { history: "replace" });
  }

  return (
    <div className="relative">
      <SearchIcon
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
      />
      <input
        type="search"
        name="q"
        value={value}
        onChange={(event) => schedule(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            submitNow();
          }
        }}
        placeholder="Найти"
        aria-label="Поиск по каталогу"
        className="h-10 w-full rounded-btn border border-line bg-surface pr-3 pl-9 text-sm text-brand-900 transition-colors outline-none placeholder:text-ink-muted hover:border-brand-500 focus-visible:border-brand-500"
      />
    </div>
  );
}
