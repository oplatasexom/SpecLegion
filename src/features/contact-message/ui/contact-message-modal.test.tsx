import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { ContactMessageModal } from "./contact-message-modal";

const post = vi.hoisted(() => vi.fn());
vi.mock("@/shared/api/catalog-client", () => ({ catalogApi: { POST: post } }));
it("при обрыве связи оставляет текст и снимает блокировку отправки", async () => {
  post.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  render(<ContactMessageModal />);
  const user = userEvent.setup();
  await user.click(screen.getByText("Написать сообщение"));
  await user.type(screen.getByLabelText("Имя"), "Никита");
  await user.type(screen.getByLabelText("Телефон"), "9001234567");
  await user.type(
    screen.getByPlaceholderText(/Что нужно подобрать/),
    "Помогите подобрать размер",
  );
  await user.click(screen.getByRole("switch"));
  await user.click(screen.getByRole("button", { name: "Отправить" }));
  expect(post).toHaveBeenCalledOnce();
  expect(await screen.findByRole("alert")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Отправить" })).toBeEnabled();
  expect(screen.getByPlaceholderText(/Что нужно подобрать/)).toHaveValue(
    "Помогите подобрать размер",
  );
});
