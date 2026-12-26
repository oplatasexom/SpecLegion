import { z } from "zod";

import { createOrder } from "@/shared/api/catalog";

const draftSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.number().int().positive(),
        variantId: z.string().min(1).max(512).optional(),
        quantity: z.number().int().min(1),
      }),
    )
    .min(1),
  delivery: z.enum(["pickup", "courier"]),
  pickupPointId: z.string().nullish(),
  address: z.string().nullish(),
  payment: z.enum(["card", "sbp", "on-delivery", "invoice"]),
  recipient: z.object({
    firstName: z.string().trim().min(2),
    lastName: z.string().trim().min(2),
    phone: z.string().regex(/^\+7\d{10}$/),
  }),
  comment: z.string().nullish(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = draftSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { code: "bad_request", message: "Заказ не прошёл проверку" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const result = await createOrder(parsed.data);

  if ("error" in result) {
    return Response.json(
      { code: "bad_request", message: result.error },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  return Response.json(result, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });
}
