import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { VariantGroup } from "@/shared/api/types";

import { VariantPicker } from "./variant-picker";

const replace = vi.hoisted(() => vi.fn());
const params = vi.hoisted(() => ({ current: new URLSearchParams() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => "/product/sapogi-zashchitnye-uteplennye",
  useSearchParams: () => params.current,
}));

const groups: VariantGroup[] = [
  {
    code: "size",
    title: "Размер",
    options: [
      { value: "40", label: "40", available: false },
      { value: "41", label: "41", available: true },
      { value: "42", label: "42", available: true },
    ],
  },
  {
    code: "color",
    title: "Цвет",
    options: [{ value: "chernyy", label: "чёрный", available: true }],
  },
];

beforeEach(() => {
  replace.mockClear();
  params.current = new URLSearchParams();
});

describe("VariantPicker", () => {
  it("выбирает первый доступный вариант, когда в адресе ничего нет", () => {
    render(<VariantPicker groups={groups} />);

    expect(screen.getByRole("button", { name: "41" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("подхватывает выбор из адреса", () => {
    params.current = new URLSearchParams("size=42");
    render(<VariantPicker groups={groups} />);

    expect(screen.getByRole("button", { name: "42" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("кладёт выбор в адрес, не добавляя записи в историю", async () => {
    const user = userEvent.setup();
    render(<VariantPicker groups={groups} />);

    await user.click(screen.getByRole("button", { name: "42" }));

    expect(replace).toHaveBeenCalledWith(
      "/product/sapogi-zashchitnye-uteplennye?size=42",
      { scroll: false },
    );
  });

  it("сохраняет уже выбранные параметры при смене другого", async () => {
    params.current = new URLSearchParams("size=42");
    const user = userEvent.setup();
    render(<VariantPicker groups={groups} />);

    await user.click(screen.getByRole("button", { name: "чёрный" }));

    expect(replace).toHaveBeenCalledWith(
      "/product/sapogi-zashchitnye-uteplennye?size=42&color=chernyy",
      { scroll: false },
    );
  });

  it("показывает закончившийся размер неактивным, а не прячет его", async () => {
    const user = userEvent.setup();
    render(<VariantPicker groups={groups} />);

    const soldOut = screen.getByRole("button", { name: "40" });
    expect(soldOut).toBeDisabled();

    await user.click(soldOut);
    expect(replace).not.toHaveBeenCalled();
  });

  it("ничего не рендерит, когда вариантов нет", () => {
    const { container } = render(<VariantPicker groups={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
