"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import SearchIcon from "@/shared/assets/icons/ui/search.svg";
import { routes } from "@/shared/config/routes";
import { IconButton } from "@/shared/ui/icon-button";
import { Modal } from "@/shared/ui/modal";

export function SearchOverlay() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setOpen(false);
    router.push(routes.search(trimmed));
  }

  return (
    <>
      <IconButton label="Поиск по каталогу" onClick={() => setOpen(true)}>
        <SearchIcon aria-hidden />
      </IconButton>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Поиск"
        description="Введите название товара, артикул или категорию"
      >
        <form onSubmit={handleSubmit} role="search" className="flex gap-2">
          <input
            autoFocus
            type="search"
            name="q"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Например, сапоги утеплённые"
            aria-label="Поисковый запрос"
            className="h-12 min-w-0 flex-1 rounded-btn border border-line bg-canvas px-4 outline-none transition-colors focus:border-brand-500"
          />
          <button
            type="submit"
            className="inline-flex h-12 items-center gap-2 rounded-btn bg-accent-500 px-5 font-medium text-white transition-colors hover:bg-accent-600"
          >
            <SearchIcon className="size-5" aria-hidden />
            Найти
          </button>
        </form>
      </Modal>
    </>
  );
}
