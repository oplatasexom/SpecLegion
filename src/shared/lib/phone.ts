const NATIONAL_LENGTH = 10;

export function phoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");

  let national = digits;
  if (national.length === 11 && /^[78]/.test(national)) national = national.slice(1);
  else if (national.startsWith("8")) national = national.slice(1);

  return national.slice(0, NATIONAL_LENGTH);
}

export function formatPhoneInput(digits: string): string {
  if (digits.length === 0) return "";

  const code = digits.slice(0, 3);
  const first = digits.slice(3, 6);
  const second = digits.slice(6, 8);
  const third = digits.slice(8, 10);

  let result = `+7 (${code}`;
  if (digits.length > 3) result += `) ${first}`;
  if (digits.length > 6) result += `-${second}`;
  if (digits.length > 8) result += `-${third}`;

  return result;
}

export function isCompletePhone(digits: string): boolean {
  return digits.length === NATIONAL_LENGTH;
}

export function toE164(digits: string): string {
  return `+7${digits}`;
}

export function fromE164(phone: string): string {
  return phoneDigits(phone);
}
