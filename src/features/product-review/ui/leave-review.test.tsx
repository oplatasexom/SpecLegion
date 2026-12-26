import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { LeaveReview } from "./leave-review";

const post = vi.hoisted(() => vi.fn());
const refresh = vi.hoisted(() => vi.fn());

vi.mock("@/shared/api/catalog-client", () => ({
  catalogApi: { POST: post },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh }),
}));

const created = {
  id: 900_001,
  author: "Иван Д.",
  rating: 5,
  publishedAt: "2026-08-01T12:00:00+03:00",
  text: "Отходили сезон на улице, ни один шов не разошёлся.",
  pros: null,
  cons: null,
  verified: true,
};

function open() {
  render(<LeaveReview slug="sapogi-zashchitnye-uteplennye" title="Сапоги защитные" />);
  return userEvent.setup();
}

beforeEach(() => {
  post.mockReset();
  refresh.mockReset();
  post.mockResolvedValue({
    data: created,
    error: undefined,
    response: { status: 201 },
  });
});

describe("LeaveReview", () => {
  it("не отправляет отзыв без оценки", async () => {
    const user = open();

    await user.click(screen.getByRole("button", { name: "Оставить отзыв" }));
    await user.type(
      screen.getByLabelText("Отзыв"),
      "Носили всю зиму, к качеству вопросов нет.",
    );
    await user.click(screen.getByRole("button", { name: "Отправить отзыв" }));

    expect(await screen.findByText("Поставьте оценку")).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  it("не пропускает отзыв из одного слова", async () => {
    const user = open();

    await user.click(screen.getByRole("button", { name: "Оставить отзыв" }));
    await user.click(screen.getByRole("radio", { name: /5/ }));
    await user.type(screen.getByLabelText("Отзыв"), "Норм");
    await user.click(screen.getByRole("button", { name: "Отправить отзыв" }));

    expect(await screen.findByText(/хотя бы 10 символов/)).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  it("отправляет оценку и текст, пустые поля — как null", async () => {
    const user = open();

    await user.click(screen.getByRole("button", { name: "Оставить отзыв" }));
    await user.click(screen.getByRole("radio", { name: /5/ }));
    await user.type(screen.getByLabelText("Отзыв"), created.text);
    await user.type(screen.getByLabelText("Достоинства"), "Тёплые");
    await user.click(screen.getByRole("button", { name: "Отправить отзыв" }));

    await waitFor(() => {
      expect(post).toHaveBeenCalledWith("/products/{slug}/reviews", {
        params: { path: { slug: "sapogi-zashchitnye-uteplennye" } },
        body: { rating: 5, text: created.text, pros: "Тёплые", cons: null },
      });
    });

    expect(refresh).toHaveBeenCalled();
  });

  it("закрывает форму после успешной отправки", async () => {
    const user = open();

    await user.click(screen.getByRole("button", { name: "Оставить отзыв" }));
    await user.click(screen.getByRole("radio", { name: /4/ }));
    await user.type(screen.getByLabelText("Отзыв"), created.text);
    await user.click(screen.getByRole("button", { name: "Отправить отзыв" }));

    await waitFor(() => {
      expect(screen.queryByLabelText("Отзыв")).not.toBeInTheDocument();
    });
  });

  it("объясняет отказ, когда отзыв уже оставлен", async () => {
    post.mockResolvedValue({
      data: undefined,
      error: { code: "already_reviewed", message: "…" },
      response: { status: 409 },
    });

    const user = open();

    await user.click(screen.getByRole("button", { name: "Оставить отзыв" }));
    await user.click(screen.getByRole("radio", { name: /5/ }));
    await user.type(screen.getByLabelText("Отзыв"), created.text);
    await user.click(screen.getByRole("button", { name: "Отправить отзыв" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Вы уже оставили отзыв об этом товаре",
    );
    expect(screen.getByLabelText("Отзыв")).toBeInTheDocument();
    expect(refresh).not.toHaveBeenCalled();
  });
});

it("сохраняет отзыв для повторной отправки при обрыве связи", async () => {
  const user = open();
  post.mockRejectedValueOnce(new TypeError("Failed to fetch"));
  await user.click(screen.getByRole("button", { name: "Оставить отзыв" }));
  await user.click(screen.getByRole("radio", { name: /5/ }));
  await user.type(screen.getByLabelText("Отзыв"), created.text);
  await user.click(screen.getByRole("button", { name: "Отправить отзыв" }));
  expect(await screen.findByRole("alert")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Отправить отзыв" })).toBeEnabled();
  expect(screen.getByLabelText("Отзыв")).toHaveValue(created.text);
});
