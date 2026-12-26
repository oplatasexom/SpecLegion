import MapPinIcon from "@/shared/assets/icons/actions/map-pin.svg";
import { routeUrl } from "@/shared/lib/geo";

export function OfficeMap({
  address,
  lat,
  lon,
}: {
  address: string;
  lat: number;
  lon: number;
}) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface">
      <div className="relative aspect-4/3 bg-canvas">
        <Grid />

        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
          <MapPinIcon className="size-10 text-accent-500 drop-shadow-sm" aria-hidden />
          <span className="sr-only">{address}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4">
        <p className="text-sm text-brand-900">{address}</p>

        <a
          href={routeUrl({ lat, lon }, address)}
          target="_blank"
          rel="noreferrer noopener"
          className="text-sm text-brand-500 underline underline-offset-2 hover:text-brand-600"
        >
          Построить маршрут
        </a>
      </div>
    </div>
  );
}

function Grid() {
  return (
    <svg
      className="absolute inset-0 size-full text-line"
      aria-hidden
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="office-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M40 0H0V40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#office-grid)" />
    </svg>
  );
}
