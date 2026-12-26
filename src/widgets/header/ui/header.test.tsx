import { render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { Header } from "./header";
vi.mock("next/navigation", () => ({
  usePathname: () => "/catalog",
  useRouter: () => ({ push: vi.fn() }),
}));
it("оставляет переходы к каталогу, избранному и корзине в мобильной навигации", () => {
  render(
    <Header
      categories={[]}
      contacts={{
        phones: [{ label: null, phone: "Тест", phoneHref: "+70000000000" }],
        address: "",
        email: "test@example.org",
        workingHours: "",
        lat: 0,
        lon: 0,
      }}
    />,
  );
  const nav = within(screen.getByRole("navigation", { name: "Мобильная навигация" }));
  for (const [name, path] of [
    ["Главная", "/"],
    ["Каталог", "/catalog"],
    ["Избранное", "/favorites"],
    ["Корзина", "/cart"],
  ]) {
    expect(nav.getByRole("link", { name })).toHaveAttribute("href", path);
  }
});
