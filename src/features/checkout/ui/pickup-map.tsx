"use client";

import { useMemo, useState } from "react";

import MapPinIcon from "@/shared/assets/icons/actions/map-pin.svg";
import type { GeocodePlace, PickupPoint } from "@/shared/api/types";
import {
  boundsOf,
  distanceKm,
  formatDistance,
  positionIn,
  routeUrl,
  type LatLon,
} from "@/shared/lib/geo";
import { Button } from "@/shared/ui/button";
import { Modal } from "@/shared/ui/modal";

import { AddressSearch } from "./address-search";

type Origin = { at: LatLon; label: string };

export function PickupMap({
  open,
  points,
  selectedId,
  onSelect,
  onClose,
}: {
  open: boolean;
  points: PickupPoint[];
  selectedId: string | null;
  onSelect: (pointId: string) => void;
  onClose: () => void;
}) {
  const [origin, setOrigin] = useState<Origin | null>(null);
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const filter = origin && origin.label === query.trim() ? "" : query.trim();

  const bounds = useMemo(
    () => boundsOf(origin ? [...points, origin.at] : points),
    [points, origin],
  );

  const visible = useMemo(() => {
    const matched = filter ? points.filter((point) => matches(point, filter)) : points;
    if (!origin) return matched;
    return [...matched].sort(
      (a, b) => distanceKm(origin.at, a) - distanceKm(origin.at, b),
    );
  }, [points, origin, filter]);

  function pickPlace(place: GeocodePlace) {
    setOrigin({ at: { lat: place.lat, lon: place.lon }, label: place.label });
    setGeoError(null);
  }

  function reset() {
    setOrigin(null);
    setQuery("");
    setGeoError(null);
  }

  function locate() {
    if (!navigator.geolocation) {
      setGeoError("Браузер не умеет определять положение — введите адрес");
      return;
    }

    setLocating(true);
    setGeoError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin({
          at: { lat: position.coords.latitude, lon: position.coords.longitude },
          label: "Ваше местоположение",
        });
        setQuery("");
        setLocating(false);
      },
      () => {
        setLocating(false);
        setGeoError("Не удалось определить положение — введите адрес вручную");
      },
      { timeout: 10_000 },
    );
  }

  return (
    <Modal
      open={open}
      onOpenChange={(next) => !next && onClose()}
      title="Пункты выдачи"
      description="Введите адрес или нажмите на метку, чтобы выбрать пункт"
      className="w-[min(56rem,calc(100vw-2rem))]"
    >
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="min-w-0 flex-1">
          <div className="relative aspect-4/3 overflow-hidden rounded-card border border-line bg-canvas">
            <Grid />

            {points.map((point) => {
              const { x, y } = positionIn(bounds, point);
              const active = point.id === selectedId;
              const lifted = active || point.id === hovered;
              const dimmed = visible.every((item) => item.id !== point.id);

              return (
                <button
                  key={point.id}
                  type="button"
                  aria-label={`Выбрать: ${point.address}`}
                  onClick={() => onSelect(point.id)}
                  onMouseEnter={() => setHovered(point.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(point.id)}
                  onBlur={() => setHovered(null)}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-full transition-transform ${
                    lifted ? "z-20 scale-110" : "z-10"
                  } ${dimmed ? "opacity-30" : ""}`}
                >
                  <MapPinIcon
                    className={`size-8 drop-shadow-sm ${
                      active ? "text-accent-500" : "text-brand-500"
                    }`}
                    aria-hidden
                  />
                </button>
              );
            })}

            {origin && <OriginMark bounds={bounds} origin={origin} />}

            {hovered && (
              <p className="pointer-events-none absolute inset-x-2 bottom-2 rounded-btn bg-surface/95 px-3 py-2 text-xs text-brand-900 shadow-sm">
                {points.find((point) => point.id === hovered)?.address}
              </p>
            )}
          </div>

          <div className="mt-3">
            <AddressSearch query={query} onQueryChange={setQuery} onPick={pickPlace} />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              onClick={locate}
              disabled={locating}
              className="h-9 px-4 text-sm"
            >
              {locating ? "Определяем…" : "Найти рядом со мной"}
            </Button>

            {origin && (
              <button
                type="button"
                onClick={reset}
                className="text-xs text-ink-muted underline transition-colors hover:text-brand-500"
              >
                Сбросить
              </button>
            )}

            {geoError && <p className="text-xs text-ink-muted">{geoError}</p>}
            {origin && !geoError && (
              <p className="min-w-0 truncate text-xs text-ink-muted">
                Ближайшие к: {origin.label}
              </p>
            )}
          </div>
        </div>

        <ul className="max-h-[24rem] space-y-2 overflow-y-auto lg:w-80 lg:shrink-0">
          {visible.map((point) => (
            <li key={point.id}>
              <div
                className={`rounded-btn border p-3 transition-colors ${
                  point.id === selectedId
                    ? "border-brand-500 bg-brand-50/50"
                    : "border-line"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelect(point.id)}
                  onMouseEnter={() => setHovered(point.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="block w-full text-left"
                >
                  <p className="text-sm font-medium text-brand-900">{point.address}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{point.workingHours}</p>
                  {origin && (
                    <p className="mt-1 text-xs text-brand-500">
                      {formatDistance(distanceKm(origin.at, point))} по прямой
                    </p>
                  )}
                </button>

                <a
                  href={routeUrl(point, point.address)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 inline-block text-xs text-ink-muted underline hover:text-brand-500"
                >
                  Построить маршрут
                </a>
              </div>
            </li>
          ))}

          {visible.length === 0 && (
            <li className="rounded-btn border border-line p-3 text-sm text-ink-muted">
              По запросу «{filter}» пунктов нет. Выберите адрес из подсказок —
              покажем ближайшие.
            </li>
          )}
        </ul>
      </div>
    </Modal>
  );
}

function matches(point: PickupPoint, query: string): boolean {
  const haystack = normalize(
    [point.address, point.title, point.landmark ?? ""].join(" "),
  );

  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е");
}

function Grid() {
  return (
    <svg
      className="absolute inset-0 size-full text-line"
      aria-hidden
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="pickup-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M40 0H0V40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pickup-grid)" />
    </svg>
  );
}

function OriginMark({
  bounds,
  origin,
}: {
  bounds: ReturnType<typeof boundsOf>;
  origin: Origin;
}) {
  const { x, y } = positionIn(bounds, origin.at);

  return (
    <span
      style={{ left: `${x}%`, top: `${y}%` }}
      className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
    >
      <span className="block size-3.5 rounded-full border-2 border-surface bg-accent-500 shadow" />
      <span className="sr-only">{origin.label}</span>
    </span>
  );
}
