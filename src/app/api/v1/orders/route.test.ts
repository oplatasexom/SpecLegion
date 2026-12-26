import { expect, it, vi } from "vitest";
import { POST } from "./route";
vi.mock("server-only", () => ({}));
const order = {
  items: [{ productId: 111, quantity: 1, variantId: "volume=10" }],
  delivery: "pickup",
  pickupPointId: "obskiy",
  payment: "card",
  recipient: { firstName: "Иван", lastName: "Тестов", phone: "+79001234567" },
};
function send(body: unknown) {
  return POST(
    new Request("http://localhost/api/v1/orders", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  );
}
it("сохраняет вариант через HTTP без доверия клиентской цене", async () => {
  const response = await send({ ...order, items: [{ ...order.items[0], price: 1 }] });
  expect(response.status).toBe(201);
  expect((await response.json()).totalAmount.amount).toBe(690);
});
it.each([
  { recipient: { ...order.recipient, phone: "123" } },
  { recipient: { ...order.recipient, firstName: "   " } },
  { pickupPointId: "unknown" },
  { delivery: "courier", address: "   " },
])("отклоняет неверные данные заказа %o", async (patch) => {
  expect((await send({ ...order, ...patch })).status).toBe(400);
});
