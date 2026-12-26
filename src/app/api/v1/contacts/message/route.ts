import { z } from "zod";

import {
  MAX_MESSAGE,
  MAX_NAME,
  MIN_MESSAGE,
  MIN_NAME,
} from "@/features/contact-message/model/message-schema";
import { isCompletePhone, phoneDigits } from "@/shared/lib/phone";

const schema = z.object({
  name: z.string().trim().min(MIN_NAME).max(MAX_NAME),
  phone: z.string().refine((value) => isCompletePhone(phoneDigits(value))),
  email: z.email().nullish(),
  message: z.string().trim().min(MIN_MESSAGE).max(MAX_MESSAGE),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      { code: "bad_request", message: "Проверьте заполненные поля" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  return new Response(null, {
    status: 202,
    headers: { "Cache-Control": "no-store" },
  });
}
