import { describe, expect, it } from "vitest";

import { boundsOf, distanceKm, formatDistance, positionIn, routeUrl } from "./geo";

const rostov = { lat: 47.2225, lon: 39.7188 };
const bataysk = { lat: 47.138, lon: 39.748 };
const taganrog = { lat: 47.236, lon: 38.896 };

describe("distanceKm", () => {
  it("считает расстояние между городами близко к реальному", () => {
    expect(distanceKm(rostov, taganrog)).toBeGreaterThan(58);
    expect(distanceKm(rostov, taganrog)).toBeLessThan(66);

    expect(distanceKm(rostov, bataysk)).toBeGreaterThan(8);
    expect(distanceKm(rostov, bataysk)).toBeLessThan(13);
  });

  it("даёт ноль для одной и той же точки", () => {
    expect(distanceKm(rostov, rostov)).toBe(0);
  });

  it("не зависит от порядка точек", () => {
    expect(distanceKm(rostov, taganrog)).toBeCloseTo(distanceKm(taganrog, rostov), 6);
  });

  it("учитывает, что градус долготы короче градуса широты", () => {
    const north = { lat: rostov.lat + 0.1, lon: rostov.lon };
    const east = { lat: rostov.lat, lon: rostov.lon + 0.1 };

    expect(distanceKm(rostov, north)).toBeGreaterThan(distanceKm(rostov, east));
  });
});

describe("formatDistance", () => {
  it("округляет метры до полусотни", () => {
    expect(formatDistance(0.42)).toBe("400 м");
    expect(formatDistance(0.78)).toBe("800 м");
  });

  it("до десяти километров показывает десятые", () => {
    expect(formatDistance(2.44)).toBe("2,4 км");
  });

  it("дальше десяти — целые: точность там всё равно ничего не даёт", () => {
    expect(formatDistance(61.7)).toBe("62 км");
  });
});

describe("раскладка точек", () => {
  it("держит все точки внутри рамки", () => {
    const points = [rostov, bataysk, taganrog];
    const bounds = boundsOf(points);

    for (const point of points) {
      const { x, y } = positionIn(bounds, point);
      expect(x).toBeGreaterThan(0);
      expect(x).toBeLessThan(100);
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(100);
    }
  });

  it("ставит север сверху", () => {
    const bounds = boundsOf([rostov, bataysk]);

    expect(positionIn(bounds, bataysk).y).toBeGreaterThan(positionIn(bounds, rostov).y);
  });

  it("ставит западное левее восточного", () => {
    const bounds = boundsOf([rostov, taganrog]);

    expect(positionIn(bounds, taganrog).x).toBeLessThan(positionIn(bounds, rostov).x);
  });

  it("не делит на ноль, когда точка одна", () => {
    const bounds = boundsOf([rostov]);
    const { x, y } = positionIn(bounds, rostov);

    expect(Number.isFinite(x)).toBe(true);
    expect(Number.isFinite(y)).toBe(true);
    expect(x).toBeCloseTo(50, 5);
    expect(y).toBeCloseTo(50, 5);
  });
});

describe("routeUrl", () => {
  it("экранирует адрес и ставит долготу перед широтой", () => {
    const url = routeUrl(rostov, "г. Ростов-на-Дону, пер. Обский 122/1");

    expect(url).toContain("ll=39.7188,47.2225");
    expect(url).not.toContain(" ");
    expect(decodeURIComponent(url)).toContain("пер. Обский 122/1");
  });
});
