import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RichText } from "./rich-text";

describe("RichText", () => {
  it("оставляет текст как есть, когда ссылок нет", () => {
    render(<RichText text="Мы доставляем заказы по всей России." />);

    expect(
      screen.getByText("Мы доставляем заказы по всей России."),
    ).toBeInTheDocument();
  });

  it("превращает подпись в ссылку, а остальной текст не трогает", () => {
    render(
      <RichText
        text="Подробнее читайте в разделе «Доставка»."
        links={[{ label: "«Доставка»", href: "/how-to-buy/delivery" }]}
      />,
    );

    const link = screen.getByRole("link", { name: "«Доставка»" });

    expect(link).toHaveAttribute("href", "/how-to-buy/delivery");
    expect(link.parentElement).toHaveTextContent(
      "Подробнее читайте в разделе «Доставка».",
    );
  });

  it("не ломает текст, если подписи в нём нет", () => {
    render(
      <RichText
        text="Свяжитесь с менеджером."
        links={[{ label: "почта", href: "#" }]}
      />,
    );

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByText("Свяжитесь с менеджером.")).toBeInTheDocument();
  });

  it("выбирает длинную подпись, когда одна вложена в другую", () => {
    render(
      <RichText
        text="Читайте «Условия оплаты» целиком."
        links={[
          { label: "оплаты", href: "/short" },
          { label: "«Условия оплаты»", href: "/long" },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: "«Условия оплаты»" })).toHaveAttribute(
      "href",
      "/long",
    );
  });

  it("уводит внешнюю ссылку в новую вкладку, а внутреннюю оставляет своей", () => {
    render(
      <RichText
        text="Пишите на mail@example.com или смотрите на example.com."
        links={[
          { label: "mail@example.com", href: "mailto:mail@example.com" },
          { label: "example.com", href: "https://example.com" },
        ]}
      />,
    );

    expect(screen.getByRole("link", { name: "mail@example.com" })).not.toHaveAttribute(
      "target",
    );
    expect(screen.getByRole("link", { name: "example.com" })).toHaveAttribute(
      "target",
      "_blank",
    );
  });
});
