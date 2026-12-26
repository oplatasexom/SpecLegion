import "server-only";

import type { Category, Contacts, Service } from "@/shared/api/types";

import { catalogCache, serverApi } from "./server";

export async function fetchLayout(): Promise<{
  categories: Category[];
  contacts: Contacts;
  services: Service[];
}> {
  const [categories, contacts, services] = await Promise.all([
    serverApi.GET("/categories", catalogCache("categories")),
    serverApi.GET("/contacts", catalogCache("contacts")),
    serverApi.GET("/services", catalogCache("services")),
  ]);

  if (categories.error || contacts.error || services.error) {
    throw new Error("Не удалось загрузить данные страницы");
  }

  return {
    categories: categories.data!.items,
    contacts: contacts.data!,
    services: services.data!.items,
  };
}
