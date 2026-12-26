import type { Money } from "@/shared/api/types";

const rub = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export function formatPrice(price: Money): string {
  return rub.format(price.amount);
}

export function formatWeight(kg: number): string {
  if (kg < 1) {
    return `${new Intl.NumberFormat("ru-RU").format(Math.round(kg * 1000))} г`;
  }

  const value = new Intl.NumberFormat("ru-RU", {
    maximumFractionDigits: 1,
  }).format(kg);

  return `${value} кг`;
}

export function formatFileSize(bytes: number): string {
  const kb = bytes / 1024;

  if (kb < 1024) {
    return `${new Intl.NumberFormat("ru-RU").format(Math.max(1, Math.round(kb)))} КБ`;
  }

  const mb = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 1 }).format(
    kb / 1024,
  );

  return `${mb} МБ`;
}

export function formatRating(value: number): string {
  return new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatProductCount(count: number): string {
  const formatted = new Intl.NumberFormat("ru-RU").format(count);
  const plural = new Intl.PluralRules("ru-RU").select(count);
  const word = plural === "one" ? "товар" : plural === "few" ? "товара" : "товаров";
  return `${formatted} ${word}`;
}

export function formatReviewCount(count: number): string {
  const formatted = new Intl.NumberFormat("ru-RU").format(count);
  const plural = new Intl.PluralRules("ru-RU").select(count);
  const word = plural === "one" ? "отзыв" : plural === "few" ? "отзыва" : "отзывов";
  return `${formatted} ${word}`;
}

export function formatPhone(e164: string): string {
  const digits = e164.replace(/\D/g, "");
  if (digits.length !== 11 || !/^[78]/.test(digits)) return e164;

  const [, code, first, second, third] =
    /^.(\d{3})(\d{3})(\d{2})(\d{2})$/.exec(digits) ?? [];

  return `+7 (${code}) ${first}-${second}-${third}`;
}

export function formatDateTime(iso: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatDiscount(price: Money, oldPrice: Money): string {
  const percent = Math.floor((1 - price.amount / oldPrice.amount) * 100);
  return `−${percent} %`;
}
