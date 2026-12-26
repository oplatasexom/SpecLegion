import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { NewsletterForm } from "./newsletter-form";

const post = vi.hoisted(() => vi.fn());
vi.mock("@/shared/api/client", () => ({ api: { POST: post } }));
it("разрешает повторить подписку без повторного ввода email", async () => {
  post
    .mockRejectedValueOnce(new TypeError("Failed to fetch"))
    .mockResolvedValueOnce({ data: {} });
  render(<NewsletterForm />);
  const user = userEvent.setup();
  const email = screen.getByRole("textbox");
  await user.type(email, "user@example.org");
  const send = screen.getByRole("button", { name: "Подписаться" });
  await user.click(send);
  expect(await screen.findByText(/Не удалось подписаться/)).toBeInTheDocument();
  expect(email).toHaveValue("user@example.org");
  await user.click(send);
  expect(await screen.findByText(/письмо с подтверждением/)).toBeInTheDocument();
});
