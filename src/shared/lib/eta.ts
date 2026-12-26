const plural = new Intl.PluralRules("ru-RU");

function days(count: number): string {
  const form = plural.select(count);
  const word = form === "one" ? "день" : form === "few" ? "дня" : "дней";
  return `${count} ${word}`;
}

export function etaLabel(inDays: number, pickup: boolean): string {
  const verb = pickup ? "Заберите" : "Доставим";

  if (inDays <= 0) return `${verb} сегодня`;
  if (inDays === 1) return `${verb} завтра`;
  if (inDays === 2) return `${verb} послезавтра`;

  return `${verb} через ${days(inDays)}`;
}
