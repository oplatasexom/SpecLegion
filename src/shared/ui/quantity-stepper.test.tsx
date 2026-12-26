import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import { QuantityStepper } from "./quantity-stepper";

function Controlled({
  initial = 1,
  max,
  onChange,
}: {
  initial?: number;
  max?: number | null;
  onChange?: (next: number) => void;
}) {
  const [value, setValue] = useState(initial);

  return (
    <QuantityStepper
      value={value}
      max={max}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

function field() {
  return screen.getByRole("textbox", { name: "Количество" });
}

describe("QuantityStepper", () => {
  it("прибавляет и убавляет по кнопкам", async () => {
    const user = userEvent.setup();
    render(<Controlled initial={2} />);

    await user.click(screen.getByRole("button", { name: "Добавить количество" }));
    expect(field()).toHaveValue("3");

    await user.click(screen.getByRole("button", { name: "Убавить количество" }));
    expect(field()).toHaveValue("2");
  });

  it("принимает количество, введённое руками", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled initial={1} onChange={onChange} />);

    await user.clear(field());
    await user.type(field(), "20");
    await user.tab();

    expect(field()).toHaveValue("20");
    expect(onChange).toHaveBeenLastCalledWith(20);
  });

  it("не даёт заказать больше, чем есть на складе", async () => {
    const user = userEvent.setup();
    render(<Controlled initial={1} max={6} />);

    await user.clear(field());
    await user.type(field(), "99");
    await user.tab();

    expect(field()).toHaveValue("6");
    expect(screen.getByRole("button", { name: "Добавить количество" })).toBeDisabled();
  });

  it("не опускается ниже единицы: удаление — отдельная кнопка", async () => {
    const user = userEvent.setup();
    render(<Controlled initial={1} />);

    expect(screen.getByRole("button", { name: "Убавить количество" })).toBeDisabled();

    await user.clear(field());
    await user.type(field(), "0");
    await user.tab();

    expect(field()).toHaveValue("1");
  });

  it("возвращает прежнее значение, если поле оставили пустым", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled initial={4} onChange={onChange} />);

    await user.clear(field());
    expect(field()).toHaveValue("");

    await user.tab();

    expect(field()).toHaveValue("4");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("не пускает в поле ничего, кроме цифр", async () => {
    const user = userEvent.setup();
    render(<Controlled initial={1} />);

    await user.clear(field());
    await user.type(field(), "1e-2шт");

    expect(field()).toHaveValue("12");
  });

  it("фиксирует значение по Enter, не отправляя форму", async () => {
    const user = userEvent.setup();
    const submit = vi.fn((event: React.FormEvent) => event.preventDefault());

    render(
      <form onSubmit={submit}>
        <Controlled initial={1} />
      </form>,
    );

    await user.clear(field());
    await user.type(field(), "7{Enter}");

    expect(field()).toHaveValue("7");
    expect(submit).not.toHaveBeenCalled();
  });
});
