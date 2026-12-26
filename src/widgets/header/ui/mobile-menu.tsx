"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { useState } from "react";

import type { Category } from "@/shared/api/types";
import { mainNav, routes } from "@/shared/config/routes";

export function MobileMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Открыть меню"
        className="inline-flex size-10 items-center justify-center rounded-full text-brand-900 transition-colors hover:text-brand-500"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-6">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-brand-900/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-[min(22rem,90vw)] flex-col overflow-y-auto bg-surface p-6">
          <Dialog.Title className="font-display text-2xl uppercase">Меню</Dialog.Title>
          <Dialog.Description className="sr-only">
            Разделы сайта и каталог товаров
          </Dialog.Description>

          <Dialog.Close
            aria-label="Закрыть меню"
            className="absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-chip hover:text-brand-500"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-5">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </Dialog.Close>

          <nav className="mt-6 flex flex-col gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-btn px-2 py-2.5 font-medium transition-colors hover:bg-brand-50 hover:text-brand-500"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={routes.bookmarks()}
              onClick={() => setOpen(false)}
              className="rounded-btn px-2 py-2.5 font-medium text-brand-900 hover:bg-brand-50 sm:hidden"
            >
              Закладки
            </Link>
          </nav>

          <p className="mt-6 mb-2 px-2 text-xs font-medium tracking-wide text-ink-muted uppercase">
            Каталог
          </p>
          <ul className="flex flex-col gap-1 pb-4">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={routes.catalog(category.slug)}
                  onClick={() => setOpen(false)}
                  className="block rounded-btn px-2 py-2 text-sm transition-colors hover:bg-brand-50 hover:text-brand-500"
                >
                  {category.title}
                </Link>
              </li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
