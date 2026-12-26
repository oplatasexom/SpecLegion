import { describe, expect, it } from "vitest";

import { buildPageList } from "./pagination";

describe("buildPageList", () => {
  it("показывает все страницы, пока они помещаются", () => {
    expect(buildPageList(1, 4)).toEqual([1, 2, 3, 4]);
  });

  it("схлопывает середину в многоточие", () => {
    expect(buildPageList(2, 11)).toEqual([1, 2, 3, "gap", 10, 11]);
  });

  it("держит края и соседей текущей страницы", () => {
    expect(buildPageList(6, 11)).toEqual([1, 2, "gap", 5, 6, 7, "gap", 10, 11]);
  });

  it("не ставит многоточие вместо одной страницы", () => {
    expect(buildPageList(5, 6)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("не дублирует номера, когда края и середина пересекаются", () => {
    const slots = buildPageList(2, 5);

    expect(slots).toEqual([1, 2, 3, 4, 5]);
    expect(new Set(slots).size).toBe(slots.length);
  });

  it("отдаёт пустой список, когда страниц нет", () => {
    expect(buildPageList(1, 0)).toEqual([]);
  });
});
