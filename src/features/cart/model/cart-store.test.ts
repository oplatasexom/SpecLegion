import { beforeEach, describe, expect, it } from "vitest";

import { useCart } from "./cart-store";

describe("cart store", () => {
  beforeEach(() => {
    useCart.getState().clear();
    localStorage.clear();
  });

  it("складывает количество при повторном добавлении, а не игнорирует", () => {
    const { add } = useCart.getState();

    add(101);
    add(101, 2);

    expect(useCart.getState().lines).toEqual([
      { productId: 101, quantity: 3, selected: true },
    ]);
  });

  it("удаляет строку, когда количество опускают до нуля", () => {
    useCart.getState().add(101, 2);
    useCart.getState().setQuantity(101, 0);

    expect(useCart.getState().lines).toEqual([]);
  });

  it("держит разные товары отдельными строками", () => {
    useCart.getState().add(1);
    useCart.getState().add(2, 5);

    expect(useCart.getState().lines.map((l) => [l.productId, l.quantity])).toEqual([
      [1, 1],
      [2, 5],
    ]);
  });

  it("отмечает добавленное сразу: иначе оформление начиналось бы с пустого счёта", () => {
    useCart.getState().add(101);
    expect(useCart.getState().lines[0]!.selected).toBe(true);
  });

  it("снимает отметку, не удаляя товар из корзины", () => {
    useCart.getState().add(101, 2);
    useCart.getState().toggleSelected(101);

    const [line] = useCart.getState().lines;
    expect(line!.selected).toBe(false);
    expect(line!.quantity).toBe(2);
  });

  it("отмечает и снимает только переданные строки", () => {
    const { add, setSelected } = useCart.getState();
    add(1);
    add(2);
    add(3);

    setSelected([1, 2], false);

    expect(useCart.getState().lines.map((l) => [l.productId, l.selected])).toEqual([
      [1, false],
      [2, false],
      [3, true],
    ]);
  });

  it("удаляет выбранные одним действием", () => {
    const { add, removeMany } = useCart.getState();
    add(1);
    add(2);
    add(3);

    removeMany([1, 3]);

    expect(useCart.getState().lines.map((l) => l.productId)).toEqual([2]);
  });

  it("сохраняет в браузер только строки, без служебных флагов", () => {
    useCart.getState().add(101, 2);

    const stored = JSON.parse(localStorage.getItem("speclegion:cart")!);
    expect(stored.state).toEqual({
      lines: [{ productId: 101, quantity: 2, selected: true }],
    });
    expect(stored.version).toBe(1);
  });
});

describe("миграция корзины", () => {
  it("отмечает строки, сохранённые до появления выбора", async () => {
    localStorage.setItem(
      "speclegion:cart",
      JSON.stringify({
        state: { lines: [{ productId: 101, quantity: 3 }] },
        version: 0,
      }),
    );

    await useCart.persist.rehydrate();

    expect(useCart.getState().lines).toEqual([
      { productId: 101, quantity: 3, selected: true },
    ]);
  });
});

it("различает варианты при добавлении, перезагрузке и удалении", async () => {
  useCart.getState().clear();
  const { add } = useCart.getState();
  add(111, 1, "volume=5", 640);
  add(111, 2, "volume=10", 640);
  add(111, 1, "volume=10", 640);
  await useCart.persist.rehydrate();
  expect(useCart.getState().lines.map((l) => [l.variantId, l.quantity])).toEqual([
    ["volume=5", 1],
    ["volume=10", 3],
  ]);
  useCart.getState().remove("111:volume=5");
  expect(useCart.getState().lines.map((l) => l.variantId)).toEqual(["volume=10"]);
});
