import { z } from "zod";

import type { ContactMessage } from "@/shared/api/types";
import { isCompletePhone, toE164 } from "@/shared/lib/phone";

export const MIN_NAME = 2;
export const MAX_NAME = 100;
export const MIN_MESSAGE = 10;
export const MAX_MESSAGE = 2000;

export type ContactMessageValues = {
  name: string;
  phone: string;
  email: string;
  message: string;
  consent: boolean;
};

export const EMPTY_CONTACT_MESSAGE: ContactMessageValues = {
  name: "",
  phone: "",
  email: "",
  message: "",
  consent: false,
};

export type ContactMessageErrors = Partial<Record<keyof ContactMessageValues, string>>;

const contactMessageSchema = z
  .object({
    name: z.string(),
    phone: z.string(),
    email: z.string(),
    message: z.string(),
    consent: z.boolean(),
  })
  .superRefine((values, ctx) => {
    const name = values.name.trim();

    if (name.length < MIN_NAME) {
      ctx.addIssue({ code: "custom", path: ["name"], message: "Как вас зовут?" });
    }

    if (name.length > MAX_NAME) {
      ctx.addIssue({
        code: "custom",
        path: ["name"],
        message: `Не длиннее ${MAX_NAME} символов`,
      });
    }

    if (!isCompletePhone(values.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Номер из десяти цифр — по нему перезвоним",
      });
    }

    const email = values.email.trim();

    if (email && !z.email().safeParse(email).success) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Проверьте адрес почты",
      });
    }

    const message = values.message.trim();

    if (message.length < MIN_MESSAGE) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message: `Опишите вопрос — хотя бы ${MIN_MESSAGE} символов`,
      });
    }

    if (message.length > MAX_MESSAGE) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message: `Не длиннее ${MAX_MESSAGE} символов`,
      });
    }

    if (!values.consent) {
      ctx.addIssue({
        code: "custom",
        path: ["consent"],
        message: "Без согласия на обработку данных сообщение отправить нельзя",
      });
    }
  });

export function validateContactMessage(
  values: ContactMessageValues,
): ContactMessageErrors {
  const result = contactMessageSchema.safeParse(values);
  if (result.success) return {};

  const errors: ContactMessageErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ContactMessageValues | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }

  return errors;
}

export function toContactMessage(values: ContactMessageValues): ContactMessage {
  return {
    name: values.name.trim(),
    phone: toE164(values.phone),
    email: values.email.trim() || null,
    message: values.message.trim(),
    consent: true,
  };
}
