import { beforeEach, describe, expect, it } from "vitest";

import { createCollectionStore } from "./create-collection-store";

describe("collection store", () => {
  const useStore = createCollectionStore("test:collection");

  beforeEach(() => {
    useStore.getState().clear();
    localStorage.clear();
  });

  it("добавляет и убирает по toggle", () => {
    const { toggle } = useStore.getState();

    toggle(101);
    expect(useStore.getState().ids).toEqual([101]);

    toggle(101);
    expect(useStore.getState().ids).toEqual([]);
  });

  it("не дублирует один и тот же товар при add", () => {
    const { add } = useStore.getState();

    add(7);
    add(7);

    expect(useStore.getState().ids).toEqual([7]);
  });

  it("сохраняет состояние в localStorage", () => {
    useStore.getState().add(42);

    const raw = localStorage.getItem("test:collection");
    expect(raw).toBeTruthy();
    expect(JSON.parse(raw!).state.ids).toEqual([42]);
  });

  it("has отвечает по текущему списку", () => {
    useStore.getState().add(5);

    expect(useStore.getState().has(5)).toBe(true);
    expect(useStore.getState().has(6)).toBe(false);
  });
});
