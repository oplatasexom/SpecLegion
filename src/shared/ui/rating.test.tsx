import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Rating } from "./rating";

describe("Rating", () => {
  it("описывает рейтинг словами для читалки", () => {
    render(<Rating value={4.9} count={137} />);
    expect(
      screen.getByRole("img", { name: "Рейтинг 4,9 из 5 на основе 137 отзывов" }),
    ).toBeInTheDocument();
  });

  it("заливает последнюю звезду частично, а не округляет до пяти", () => {
    const { container } = render(<Rating value={4.9} />);
    const clips = container.querySelectorAll<HTMLElement>("span[style*='width']");

    expect(clips).toHaveLength(5);
    expect(clips[4].style.width).toBe("90%");
  });

  it("не рисует заливку у звёзд выше значения", () => {
    const { container } = render(<Rating value={3} />);
    const clips = container.querySelectorAll("span[style*='width']");
    expect(clips).toHaveLength(3);
  });
});
