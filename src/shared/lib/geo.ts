export type LatLon = { lat: number; lon: number };

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export function distanceKm(from: LatLon, to: LatLon): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLon = toRadians(to.lon - from.lon);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.lat)) *
      Math.cos(toRadians(to.lat)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round((km * 1000) / 50) * 50} м`;
  }

  const digits = km < 10 ? 1 : 0;
  return `${new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(km)} км`;
}

type Bounds = { minLat: number; maxLat: number; minLon: number; maxLon: number };

export function boundsOf(points: LatLon[], padding = 0.12): Bounds {
  const lats = points.map((point) => point.lat);
  const lons = points.map((point) => point.lon);

  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);

  const latPad = Math.max((maxLat - minLat) * padding, 0.01);
  const lonPad = Math.max((maxLon - minLon) * padding, 0.01);

  return {
    minLat: minLat - latPad,
    maxLat: maxLat + latPad,
    minLon: minLon - lonPad,
    maxLon: maxLon + lonPad,
  };
}

export function positionIn(bounds: Bounds, point: LatLon): { x: number; y: number } {
  const x = ((point.lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * 100;
  const y = ((bounds.maxLat - point.lat) / (bounds.maxLat - bounds.minLat)) * 100;
  return { x, y };
}

export function routeUrl(point: LatLon, label: string): string {
  const query = encodeURIComponent(label);
  return `https://yandex.ru/maps/?text=${query}&ll=${point.lon},${point.lat}&z=17`;
}
