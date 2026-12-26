import { beforeEach, describe, expect, it } from "vitest";

import { RECENTLY_VIEWED_LIMIT, useRecentlyViewed } from "./recently-viewed-store";

describe("useRecentlyViewed", () => {
  beforeEach(() => {
    useRecentlyViewed.getState().clear();
  });

  it("кладёт последний просмотр в начало списка", () => {
    const { record } = useRecentlyViewed.getState();
    record(1);
    record(2);

    expect(useRecentlyViewed.getState().ids).toEqual([2, 1]);
  });

  it("не дублирует товар, а поднимает его наверх", () => {
    const { record } = useRecentlyViewed.getState();
    record(1);
    record(2);
    record(1);

    expect(useRecentlyViewed.getState().ids).toEqual([1, 2]);
  });

  it("держит не больше лимита, вытесняя самые старые", () => {
    const { record } = useRecentlyViewed.getState();
    for (let id = 1; id <= RECENTLY_VIEWED_LIMIT + 5; id += 1) record(id);

    const { ids } = useRecentlyViewed.getState();
    expect(ids).toHaveLength(RECENTLY_VIEWED_LIMIT);
    expect(ids[0]).toBe(RECENTLY_VIEWED_LIMIT + 5);
    expect(ids).not.toContain(1);
  });
});
