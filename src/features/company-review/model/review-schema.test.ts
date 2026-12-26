import { describe, expect, it } from "vitest";

import {
  EMPTY_COMPANY_REVIEW,
  MAX_FILE_SIZE,
  companyReviewFromForm,
  companyReviewToForm,
  validateCompanyReview,
  type CompanyReviewValues,
} from "./review-schema";

const filled: CompanyReviewValues = {
  author: "Пётр Иванов",
  fromCompany: false,
  company: "",
  rating: 5,
  text: "Отгрузили сорок пар за два дня, размеры совпали с таблицей.",
  file: null,
  consent: true,
};

function fileOf({ type = "image/png", size = 1024 } = {}): File {
  const file = new File(["x"], "photo.png", { type });
  Object.defineProperty(file, "size", { value: size });
  return file;
}

describe("проверка отзыва о компании", () => {
  it("пропускает заполненный отзыв", () => {
    expect(validateCompanyReview(filled)).toEqual({});
  });

  it("требует имя, оценку, текст и согласие у пустой формы", () => {
    const errors = validateCompanyReview(EMPTY_COMPANY_REVIEW);

    expect(Object.keys(errors).sort()).toEqual(["author", "consent", "rating", "text"]);
  });

  it("не отправляет отзыв без согласия на обработку данных", () => {
    const errors = validateCompanyReview({ ...filled, consent: false });
    expect(errors.consent).toBeDefined();
  });

  it("спрашивает организацию только у тех, кто пишет от её лица", () => {
    expect(
      validateCompanyReview({ ...filled, fromCompany: false }).company,
    ).toBeUndefined();
    expect(
      validateCompanyReview({ ...filled, fromCompany: true, company: "" }).company,
    ).toBeDefined();
  });

  it("отбивает чужой тип файла и слишком тяжёлый файл", () => {
    expect(
      validateCompanyReview({ ...filled, file: fileOf({ type: "application/zip" }) })
        .file,
    ).toBeDefined();

    expect(
      validateCompanyReview({ ...filled, file: fileOf({ size: MAX_FILE_SIZE + 1 }) })
        .file,
    ).toBeDefined();

    expect(validateCompanyReview({ ...filled, file: fileOf() }).file).toBeUndefined();
  });

  it("собирает и разбирает форму обратно в те же значения", () => {
    const values: CompanyReviewValues = {
      ...filled,
      fromCompany: true,
      company: "ООО «Дон-Строй-Ресурс»",
    };

    expect(companyReviewFromForm(companyReviewToForm(values))).toEqual(values);
  });

  it("не считает вложением пустой input: файл нулевого размера — это «ничего»", () => {
    const form = companyReviewToForm(filled);
    form.set("file", new File([], ""));

    expect(companyReviewFromForm(form).file).toBeNull();
  });
});
