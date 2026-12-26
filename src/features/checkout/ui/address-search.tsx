"use client";

import { useQuery } from "@tanstack/react-query";
import { useId, useRef, useState } from "react";

import { catalogApi } from "@/shared/api/catalog-client";
import type { GeocodePlace } from "@/shared/api/types";
import SearchIcon from "@/shared/assets/icons/ui/search.svg";
import { useDebouncedValue } from "@/shared/lib/use-debounced-value";

const MIN_QUERY = 2;

export function AddressSearch({
  query,
  onQueryChange,
  onPick,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onPick: (place: GeocodePlace) => void;
}) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debounced = useDebouncedValue(query.trim());
  const enabled = debounced.length >= MIN_QUERY;

  const { data, isFetching } = useQuery({
    queryKey: ["geocode", debounced],
    enabled,
    staleTime: 10 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await catalogApi.GET("/geocode", {
        params: { query: { q: debounced, limit: 6 } },
      });
      if (error || !data) throw new Error("Не удалось найти адрес");
      return data.items;
    },
  });

  const items = enabled ? (data ?? []) : [];
  const expanded = open && items.length > 0;

  function pick(place: GeocodePlace) {
    onPick(place);
    onQueryChange(place.label);
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (!expanded) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % items.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index - 1 + items.length) % items.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const place = items[active];
      if (place) pick(place);
    }
  }

  return (
    <div className="relative">
      <SearchIcon
        className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted"
        aria-hidden
      />

      <input
        type="search"
        role="combobox"
        aria-label="Поиск по адресу"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        aria-autocomplete="list"
        aria-activedescendant={expanded ? `${listId}-${active}` : undefined}
        autoComplete="off"
        placeholder="Город, район или улица"
        value={query}
        onChange={(event) => {
          onQueryChange(event.target.value);
          setActive(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          blurTimer.current = setTimeout(() => setOpen(false), 150);
        }}
        onKeyDown={onKeyDown}
        className="h-11 w-full rounded-btn border border-line bg-surface pr-3.5 pl-10 text-sm text-brand-900 transition-colors outline-none placeholder:text-ink-muted/70 focus:border-brand-500"
      />

      {enabled && isFetching && !expanded && (
        <span className="absolute top-1/2 right-3.5 -translate-y-1/2 text-xs text-ink-muted">
          Ищем…
        </span>
      )}

      {expanded && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Найденные адреса"
          className="absolute inset-x-0 top-[calc(100%+0.25rem)] z-40 overflow-hidden rounded-btn border border-line bg-surface py-1 shadow-lg"
        >
          {items.map((place, index) => (
            <li
              key={place.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              onMouseEnter={() => setActive(index)}
              onMouseDown={(event) => {
                event.preventDefault();
                if (blurTimer.current) clearTimeout(blurTimer.current);
                pick(place);
              }}
              className={`cursor-pointer px-3.5 py-2 text-sm transition-colors ${
                index === active ? "bg-brand-50 text-brand-900" : "text-brand-900"
              }`}
            >
              {place.label}
            </li>
          ))}
        </ul>
      )}

      {enabled && !isFetching && items.length === 0 && (
        <p className="mt-1.5 text-xs text-ink-muted">
          Ничего не нашлось — попробуйте только улицу или город
        </p>
      )}
    </div>
  );
}
