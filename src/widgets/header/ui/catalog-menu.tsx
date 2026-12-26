"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import type { Category } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { CategoryIcon } from "@/entities/category/ui/category-icon";

export function CatalogMenu({ categories }: { categories: Category[] }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="group inline-flex items-center gap-1.5 text-nav font-medium text-brand-900 transition-colors outline-none hover:text-brand-500 data-[state=open]:text-brand-500">
        Каталог
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          className="size-4 transition-transform group-data-[state=open]:rotate-180"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={16}
          className="z-50 max-h-[70vh] w-[min(60rem,calc(100vw-2rem))] overflow-y-auto rounded-card border border-line bg-surface p-6 shadow-xl"
        >
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <li key={category.id}>
                <DropdownMenu.Item asChild>
                  <a
                    href={routes.catalog(category.slug)}
                    className="group flex items-start gap-3 rounded-btn p-2 outline-none hover:bg-brand-50 focus-visible:bg-brand-50"
                  >
                    <CategoryIcon
                      name={category.icon}
                      className="mt-0.5 size-8 shrink-0 text-brand-900 transition-colors group-hover:text-brand-500"
                    />
                    <span className="text-sm font-medium text-brand-900 transition-colors group-hover:text-brand-500">
                      {category.title}
                    </span>
                  </a>
                </DropdownMenu.Item>

                {category.subcategories.length > 0 && (
                  <ul className="mt-1 ml-13 flex flex-col gap-1">
                    {category.subcategories.slice(0, 4).map((sub) => (
                      <li key={sub.slug}>
                        <DropdownMenu.Item asChild>
                          <a
                            href={routes.catalog(category.slug, sub.slug)}
                            className="block rounded px-1 text-sm text-ink-muted outline-none transition-colors hover:text-brand-500 focus-visible:text-brand-500"
                          >
                            {sub.title}
                          </a>
                        </DropdownMenu.Item>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
