import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { PickupPoint } from "@/shared/api/types";

import { PickupMap } from "./pickup-map";

const get = vi.hoisted(() => vi.fn());

vi.mock("@/shared/api/catalog-client", () => ({
  catalogApi: { GET: get },
}));

const obskiy: PickupPoint = {
  id: "obskiy",
  service: "own",
  title: "Склад на Обском",
  address: "г. Ростов-на-Дону, пер. Обский 122/1",
  workingHours: "пн–пт 9:00–18:00",
  etaDays: 0,
  lat: 47.2624,
  lon: 39.6836,
  default: true,
};

const nagibina: PickupPoint = {
  id: "nagibina",
  service: "ozon",
  title: "Ozon на Нагибина",
  address: "г. Ростов-на-Дону, пр. Михаила Нагибина 32а",
  workingHours: "ежедневно 10:00–20:00",
  etaDays: 1,
  lat: 47.257,
  lon: 39.718,
  default: false,
};

const taganrog: PickupPoint = {
  id: "taganrog",
  service: "yandex",
  title: "Яндекс Маркет в Таганроге",
  address: "г. Таганрог, ул. Москатова 27",
  workingHours: "пн–пт 9:00–18:00",
  etaDays: 3,
  lat: 47.236,
  lon: 38.896,
  default: false,
};

const points = [obskiy, taganrog, nagibina];

const place = {
  id: "rnd-nagibina",
  label: "пр. Михаила Нагибина, Ростов-на-Дону",
  kind: "street" as const,
  lat: 47.2565,
  lon: 39.7185,
};

function setup(props: Partial<React.ComponentProps<typeof PickupMap>> = {}) {
  const onSelect = vi.fn();
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  render(
    <QueryClientProvider client={client}>
      <PickupMap
        open
        points={points}
        selectedId={null}
        onSelect={onSelect}
        onClose={vi.fn()}
        {...props}
      />
    </QueryClientProvider>,
  );

  return { onSelect };
}

function listedAddresses(): string[] {
  return screen
    .getAllByRole("listitem")
    .map((item) => item.textContent ?? "")
    .filter((text) => text.includes("Ростов") || text.includes("Таганрог"));
}

beforeEach(() => {
  get.mockReset();
  get.mockResolvedValue({ data: { items: [place] }, error: undefined });
});

describe("PickupMap", () => {
  it("сортирует пункты от выбранного адреса, не спрашивая геолокацию", async () => {
    const user = userEvent.setup();
    const getCurrentPosition = vi.fn();
    vi.stubGlobal("navigator", {
      ...navigator,
      geolocation: { getCurrentPosition },
    });

    setup();

    expect(listedAddresses()[0]).toContain("пер. Обский");

    await user.type(screen.getByRole("combobox"), "нагибина");

    const option = await screen.findByRole(
      "option",
      { name: place.label },
      { timeout: 3000 },
    );
    await user.click(option);

    await waitFor(() => {
      expect(listedAddresses()[0]).toContain("Михаила Нагибина");
    });

    expect(listedAddresses().at(-1)).toContain("Таганрог");
    expect(getCurrentPosition).not.toHaveBeenCalled();

    vi.unstubAllGlobals();
  });

  it("показывает расстояние до каждого пункта после выбора адреса", async () => {
    const user = userEvent.setup();
    setup();

    expect(screen.queryByText(/по прямой/)).not.toBeInTheDocument();

    await user.type(screen.getByRole("combobox"), "нагибина");
    await user.click(
      await screen.findByRole("option", { name: place.label }, { timeout: 3000 }),
    );

    await waitFor(() => {
      expect(screen.getAllByText(/по прямой/).length).toBe(points.length);
    });

    expect(screen.getByText(`Ближайшие к: ${place.label}`)).toBeInTheDocument();
  });

  it("фильтрует список пунктов по набранному тексту, пока адрес не выбран", async () => {
    const user = userEvent.setup();
    get.mockResolvedValue({ data: { items: [] }, error: undefined });

    setup();

    await user.type(screen.getByRole("combobox"), "таганрог");

    await waitFor(() => {
      expect(listedAddresses()).toHaveLength(1);
    });
    expect(listedAddresses()[0]).toContain("Таганрог");
  });

  it("не требует геолокации, чтобы выбрать пункт", async () => {
    const user = userEvent.setup();
    const { onSelect } = setup();

    await user.click(screen.getByRole("button", { name: /Выбрать: г. Таганрог/ }));

    expect(onSelect).toHaveBeenCalledWith("taganrog");
  });

  it("сбрасывает точку отсчёта и возвращает полный список", async () => {
    const user = userEvent.setup();
    setup();

    await user.type(screen.getByRole("combobox"), "нагибина");
    await user.click(
      await screen.findByRole("option", { name: place.label }, { timeout: 3000 }),
    );
    await waitFor(() => {
      expect(screen.getByText(/Ближайшие к:/)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "Сбросить" }));

    expect(screen.queryByText(/Ближайшие к:/)).not.toBeInTheDocument();
    expect(listedAddresses()).toHaveLength(points.length);
  });
});
