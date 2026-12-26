import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import type { Certification } from "@/shared/api/types";

import { CertificationBadges } from "./certification-badges";

const items: Certification[] = [
  {
    code: "tn",
    label: "Защита от пониженных температур",
    mark: "Тн",
    description: "Утеплённая конструкция для работы на холоде, испытана до −30 °C.",
  },
  {
    code: "mun200",
    label: "Ударопрочный подносок 200 Дж",
    mark: "Мун 200",
    description: "Подносок держит удар 200 Дж — это груз 20 кг, упавший с метра.",
  },
];

describe("CertificationBadges", () => {
  it("называет знак полностью, не заставляя разгадывать маркировку", () => {
    render(<CertificationBadges items={items} />);
    
    for (const item of items) {
      expect(screen.getByRole("button", { name: item.label })).toBeInTheDocument();
    }
  });

  it("раскрывает расшифровку по наведению", async () => {
    const user = userEvent.setup();
    render(<CertificationBadges items={items} />);

    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    await user.hover(screen.getByRole("button", { name: items[0]!.label }));

    const tip = await screen.findByRole("tooltip");
    expect(tip).toHaveTextContent(items[0]!.description);
  });

  it("раскрывает расшифровку по нажатию — на телефоне наводить нечем", async () => {
    const user = userEvent.setup();
    render(<CertificationBadges items={items} />);

    await user.click(screen.getByRole("button", { name: items[1]!.label }));

    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      items[1]!.description,
    );
  });

  it("доступен с клавиатуры и связан с подсказкой через aria-describedby", async () => {
    const user = userEvent.setup();
    render(<CertificationBadges items={items} />);

    await user.tab();

    const trigger = screen.getByRole("button", { name: items[0]!.label });
    expect(trigger).toHaveFocus();

    const tip = await screen.findByRole("tooltip");
    expect(trigger).toHaveAttribute("aria-describedby", tip.id);
  });

  it("закрывает подсказку по Escape", async () => {
    const user = userEvent.setup();
    render(<CertificationBadges items={items} />);

    await user.click(screen.getByRole("button", { name: items[0]!.label }));
    expect(await screen.findByRole("tooltip")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    });
  });

  it("показывает по одной подсказке за раз", async () => {
    const user = userEvent.setup();
    render(<CertificationBadges items={items} />);

    await user.click(screen.getByRole("button", { name: items[0]!.label }));
    expect(await screen.findByRole("tooltip")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: items[1]!.label }));

    await waitFor(() => {
      expect(screen.getAllByRole("tooltip")).toHaveLength(1);
    });
    expect(screen.getByRole("tooltip")).toHaveTextContent(items[1]!.description);
  });
});
