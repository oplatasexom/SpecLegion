import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import { useCart } from "@/features/cart/model/cart-store";

import ProductPage, { generateMetadata } from "./page";

const params = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({}),
  usePathname: () => "/product",
  useSearchParams: () => params.value,
}));
vi.mock("next/server", () => ({ connection: async () => {} }));
vi.mock("@/shared/api/server", () => ({
  catalogCache: () => ({}),
  serverApi: {
    GET: async () => ({ data: { items: [], phones: [{ phoneHref: "+70000000000" }] } }),
  },
}));
vi.mock("@/widgets/header/ui/header", () => ({ Header: () => null }));
vi.mock("@/widgets/footer/ui/footer", () => ({ Footer: () => null }));
vi.mock("@/widgets/product-detail/ui/product-reviews", () => ({
  ProductReviews: () => null,
}));
vi.mock("@/widgets/recently-viewed/ui/recently-viewed", () => ({
  RecentlyViewed: () => null,
}));
vi.mock("@/widgets/product-showcase/ui/product-showcase", () => ({
  ProductShowcase: () => null,
}));

async function show(slug: string, selection: Record<string, string>) {
  useCart.setState({ hydrated: true, lines: [] });
  params.value = new URLSearchParams(selection);
  const props = {
    params: Promise.resolve({ slug }),
    searchParams: Promise.resolve(selection),
  };
  const { container } = render(await ProductPage(props));
  const json = JSON.parse(
    container.querySelector('script[type="application/ld+json"]')!.textContent!,
  );
  return { offer: json["@graph"][1].offers, metadata: await generateMetadata(props) };
}

it("согласует заголовок, свойства, цену, JSON-LD и корзину с выбором 10 л", async () => {
  const { offer, metadata } = await show("nezamerzayka-30", { volume: "10" });
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("10 л");
  expect(
    screen
      .getAllByText("Объём")
      .filter((el) => el.tagName === "DT")
      .map((el) => el.parentElement?.textContent),
  ).toContain("Объём10 л");
  expect(String(metadata.title).replace(/\s/g, " ")).toContain("690 ₽");
  expect(offer.price).toBe(690);
  await userEvent.click(screen.getByRole("button", { name: /Добавить «.*10 л/ }));
  expect(useCart.getState().lines[0]).toMatchObject({
    productId: 111,
    variantId: "volume=10",
  });
});

it("не позволяет купить отсутствующий размер по прямой ссылке", async () => {
  const { offer } = await show("sapogi-zashchitnye-uteplennye", { size: "44" });
  expect(
    screen.queryByRole("button", { name: /Добавить «Сапоги/ }),
  ).not.toBeInTheDocument();
  expect(offer.availability).toContain("OutOfStock");
  expect(screen.getByRole("button", { name: "45" })).toBeEnabled();
});
