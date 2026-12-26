import { describe, expect, it } from "vitest";

import type { Money, VariantGroup } from "@/shared/api/types";

import { hasOwnPrices, priceOf, selectVariants } from "@/shared/lib/product-variant";

const money = (amount: number): Money => ({ amount, currency: "RUB", from: false });

const volume: VariantGroup = {
  code: "volume",
  title: "Объём",
  options: [
    {
      value: "5",
      label: "5 л",
      available: true,
      price: money(390),
      oldPrice: money(450),
    },
    { value: "10", label: "10 л", available: true, price: money(690), oldPrice: null },
  ],
};

const size: VariantGroup = {
  code: "size",
  title: "Размер",
  options: [
    { value: "40", label: "40", available: false, price: null, oldPrice: null },
    { value: "41", label: "41", available: true, price: null, oldPrice: null },
    { value: "42", label: "42", available: true, price: null, oldPrice: null },
  ],
};

const product = { price: money(390), oldPrice: money(450) };

describe("цена варианта", () => {
  it("по умолчанию берёт первый доступный вариант", () => {
    expect(selectVariants([size], {}).size!.value).toBe("41");
  });

  it("подхватывает выбор из адреса", () => {
    expect(selectVariants([size], { size: "42" }).size!.value).toBe("42");
  });

  it("на неизвестное значение откатывается к первому доступному", () => {
    expect(selectVariants([size], { size: "99" }).size!.value).toBe("41");
  });

  it("меняет цену вместе с объёмом", () => {
    const litres5 = priceOf(product, [volume], selectVariants([volume], {}));
    expect(litres5.price.amount).toBe(390);
    expect(litres5.oldPrice?.amount).toBe(450);

    const litres10 = priceOf(
      product,
      [volume],
      selectVariants([volume], { volume: "10" }),
    );
    expect(litres10.price.amount).toBe(690);
    expect(litres10.oldPrice).toBeNull();
  });

  it("оставляет цену товара, когда у варианта своей нет", () => {
    const result = priceOf(product, [size], selectVariants([size], { size: "42" }));
    expect(result.price.amount).toBe(390);
    expect(result.oldPrice?.amount).toBe(450);
  });

  it("отличает ценообразующую группу от обычной", () => {
    expect(hasOwnPrices(volume)).toBe(true);
    expect(hasOwnPrices(size)).toBe(false);
  });
});
