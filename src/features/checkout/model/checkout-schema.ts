import { z } from "zod";

import { isCompletePhone } from "@/shared/lib/phone";

const checkoutSchema = z
  .object({
    delivery: z.enum(["pickup", "courier"]),
    pickupPointId: z.string().nullable(),
    address: z.string(),
    payment: z.enum(["card", "sbp", "on-delivery", "invoice"]),
    firstName: z.string(),
    lastName: z.string(),
    phone: z.string(),
    comment: z.string(),
  })
  .superRefine((values, ctx) => {
    if (values.firstName.trim().length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["firstName"],
        message: "Укажите имя",
      });
    }

    if (values.lastName.trim().length < 2) {
      ctx.addIssue({
        code: "custom",
        path: ["lastName"],
        message: "Укажите фамилию",
      });
    }

    if (!isCompletePhone(values.phone)) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: "Номер из десяти цифр после +7",
      });
    }

    if (values.delivery === "pickup" && !values.pickupPointId) {
      ctx.addIssue({
        code: "custom",
        path: ["pickupPointId"],
        message: "Выберите пункт выдачи",
      });
    }

    if (values.delivery === "courier" && values.address.trim().length < 5) {
      ctx.addIssue({
        code: "custom",
        path: ["address"],
        message: "Укажите адрес доставки",
      });
    }
  });

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

export function validateCheckout(values: CheckoutValues): CheckoutErrors {
  const result = checkoutSchema.safeParse(values);
  if (result.success) return {};

  const errors: CheckoutErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof CheckoutValues | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }

  return errors;
}
