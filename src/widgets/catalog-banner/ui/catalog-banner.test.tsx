import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { CatalogBanner as Banner } from "@/shared/api/types";

import { CatalogBanner } from "./catalog-banner";

const banners: Banner[] = [
  {
    id: 101,
    title: "Сапоги защитные утеплённые",
    subtitle: "на ПУ/ПУ подошве\nс металлическим подноском",
    image: "/mock/products/sapogi-zashchitnye-uteplennye.png",
    href: "/product/sapogi-zashchitnye-uteplennye",
    certifications: [
      {
        code: "tn",
        label: "Защита от пониженных температур",
        mark: "Тн",
        description: "Утеплённая конструкция для работы на холоде.",
      },
    ],
  },
  {
    id: 110,
    title: "Мост задний в сборе",
    subtitle: "для ГАЗель 3302\nсо ступицами и тормозами",
    image: "/mock/products/most-gazel.png",
    href: "/product/most-zadniy-gazel-3302",
    certifications: [],
  },
];

describe("CatalogBanner", () => {
  it("ведёт каждый баннер на карточку товара", () => {
    render(<CatalogBanner banners={banners} />);

    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/product/sapogi-zashchitnye-uteplennye",
      "/product/most-zadniy-gazel-3302",
    ]);
  });

  it("листается стрелками и не показывает точек", () => {
    render(<CatalogBanner banners={banners} />);

    expect(screen.getByRole("button", { name: "Предыдущий слайд" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Следующий слайд" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Баннер \d/ })).toBeNull();
  });

  it("проговаривает читалке маркировку, впечатанную в фотографию", () => {
    render(<CatalogBanner banners={banners} />);

    expect(
      screen.getByText(/Защитные свойства: Защита от пониженных температур/),
    ).toBeInTheDocument();
  });

  it("ничего не рендерит на пустом списке", () => {
    const { container } = render(<CatalogBanner banners={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
