import type { Certification, CertificationCode } from "@/shared/api/types";

const LABELS: Record<CertificationCode, string> = {
  leather: "Натуральная кожа",
  tn: "Защита от пониженных температур",
  mun200: "Ударопрочный подносок 200 Дж",
  miz: "Механические воздействия и загрязнения",
  ns: "Защита от сырой нефти",
  nm: "Защита от нефтяных масел",
  k20: "Защита от кислот концентрацией до 20 %",
  shch20: "Защита от щелочей концентрацией до 20 %",
};

const MARKS: Record<CertificationCode, string> = {
  leather: "Кожа",
  tn: "Тн",
  mun200: "Мун 200",
  miz: "МиЗ",
  ns: "Нс",
  nm: "Нм",
  k20: "К20",
  shch20: "Щ20",
};

const DESCRIPTIONS: Record<CertificationCode, string> = {
  leather:
    "Верх из натуральной кожи — держит форму, не дубеет на морозе и служит дольше заменителя.",
  tn: "Утеплённая конструкция для работы на холоде, испытана до −30 °C.",
  mun200: "Подносок держит удар 200 Дж — это груз 20 кг, упавший с метра.",
  miz: "Защита от истирания, проколов и общих производственных загрязнений.",
  ns: "Стойкость к сырой нефти — для промысла, нефтебаз и наливных эстакад.",
  nm: "Стойкость к нефтяным маслам и продуктам их переработки.",
  k20: "Материалы не разрушаются от растворов кислот концентрацией до 20 %.",
  shch20: "Материалы не разрушаются от растворов щелочей концентрацией до 20 %.",
};

export function certifications(...codes: CertificationCode[]): Certification[] {
  return codes.map((code) => ({
    code,
    label: LABELS[code],
    mark: MARKS[code],
    description: DESCRIPTIONS[code],
  }));
}

export function protectionMarks(items: Certification[]): string {
  return items.map((item) => item.mark).join(", ");
}
