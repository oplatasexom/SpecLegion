import type { DeliveryMethod } from "@/shared/api/types";

export function deliveryFor(method: DeliveryMethod, subtotal: number): DeliveryMethod {
  if (method.freeFrom == null || subtotal < method.freeFrom) return method;
  return { ...method, price: { ...method.price, amount: 0, from: false } };
}
