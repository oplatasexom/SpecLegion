import { describe, expect, it } from "vitest";

import {
  formatPhoneInput,
  fromE164,
  isCompletePhone,
  phoneDigits,
  toE164,
} from "./phone";

describe("phoneDigits", () => {
  it("выбрасывает всё, кроме цифр", () => {
    expect(phoneDigits("+7 (928) 613-40-05")).toBe("9286134005");
  });

  it("отбрасывает код страны в обеих привычных записях", () => {
    expect(phoneDigits("89286134005")).toBe("9286134005");
    expect(phoneDigits("79286134005")).toBe("9286134005");
  });

  it("не даёт набрать больше десяти цифр", () => {
    expect(phoneDigits("9286134005123")).toBe("9286134005");
  });

  it("переживает пустой ввод и мусор", () => {
    expect(phoneDigits("")).toBe("");
    expect(phoneDigits("телефон")).toBe("");
  });

  it("не съедает семёрку кода региона: 7xx — это не код страны", () => {
    expect(phoneDigits("7005551234")).toBe("7005551234");
    expect(phoneDigits("+7 700 555-12-34")).toBe("7005551234");
  });

  it("снимает междугородний префикс, набранный первым", () => {
    expect(phoneDigits("8")).toBe("");
    expect(phoneDigits("89")).toBe("9");
    expect(phoneDigits("8928")).toBe("928");
  });
});

describe("formatPhoneInput", () => {
  it("не дорисовывает хвост маски по мере набора", () => {
    expect(formatPhoneInput("")).toBe("");
    expect(formatPhoneInput("928")).toBe("+7 (928");
    expect(formatPhoneInput("9286")).toBe("+7 (928) 6");
    expect(formatPhoneInput("928613")).toBe("+7 (928) 613");
    expect(formatPhoneInput("92861340")).toBe("+7 (928) 613-40");
  });

  it("собирает полный номер", () => {
    expect(formatPhoneInput("9286134005")).toBe("+7 (928) 613-40-05");
  });
});

describe("номер для заказа", () => {
  it("считает полным только номер из десяти цифр", () => {
    expect(isCompletePhone("928613400")).toBe(false);
    expect(isCompletePhone("9286134005")).toBe(true);
  });

  it("уходит в заказ в E.164 и возвращается обратно", () => {
    expect(toE164("9286134005")).toBe("+79286134005");
    expect(fromE164("+79286134005")).toBe("9286134005");
  });
});
