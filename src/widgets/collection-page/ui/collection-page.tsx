"use client";

import { useBookmarks, useFavorites } from "@/features/collections/model/stores";
import { useCollectionProducts } from "@/features/collections/model/use-collection-products";
import EmptyBoxIcon from "@/shared/assets/icons/empty/empty-box.svg";
import EmptyHeartIcon from "@/shared/assets/icons/empty/empty-heart.svg";
import { routes } from "@/shared/config/routes";
import { formatProductCount } from "@/shared/lib/format";
import { Container } from "@/shared/ui/container";
import { EmptyState } from "@/shared/ui/empty-state";
import { InteractiveProductCard } from "@/widgets/product-card/ui/interactive-product-card";

const config = {
  favorites: {
    store: useFavorites,
    title: "Избранное",
    icon: EmptyHeartIcon,
    emptyTitle: "В избранном пока пусто",
    emptyDescription:
      "Нажимайте на сердечко у товара — он появится здесь, и его будет легко найти.",
  },
  bookmarks: {
    store: useBookmarks,
    title: "Закладки",
    icon: EmptyBoxIcon,
    emptyTitle: "Закладок пока нет",
    emptyDescription:
      "Откладывайте сюда то, к чему хотите вернуться: список сохранится в этом браузере.",
  },
} as const;

export function CollectionPage({ kind }: { kind: keyof typeof config }) {
  const { store, title, icon, emptyTitle, emptyDescription } = config[kind];

  const contents = useCollectionProducts(store);
  const hydrated = store((state) => state.hydrated);
  const clear = store((state) => state.clear);

  const { products } = contents;

  if (!hydrated || contents.isLoading) {
    return (
      <Container className="py-6 lg:py-10">
        <Heading title={title} />
        <p className="mt-8 text-sm text-ink-muted">Загружаем список…</p>
      </Container>
    );
  }

  if (contents.isError) {
    return (
      <Container className="py-6 lg:py-10">
        <Heading title={title} />
        <div className="mt-8 rounded-card border border-line bg-surface p-8 text-center">
          <p className="text-sm text-ink-muted">
            Не удалось загрузить список. Проверьте соединение.
          </p>
          <button
            type="button"
            onClick={contents.retry}
            className="mt-4 text-sm font-medium text-brand-500 hover:underline"
          >
            Попробовать ещё раз
          </button>
        </div>
      </Container>
    );
  }

  if (products.length === 0) {
    return (
      <Container className="py-6 lg:py-10">
        <Heading title={title} />
        <EmptyState
          className="mt-8"
          icon={icon}
          title={emptyTitle}
          description={emptyDescription}
          action={{ label: "Перейти в каталог", href: routes.catalog() }}
        />
      </Container>
    );
  }

  return (
    <Container className="py-6 lg:py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <Heading title={title} count={products.length} />

        <button
          type="button"
          onClick={clear}
          className="text-sm text-ink-muted transition-colors hover:text-accent-500"
        >
          Очистить список
        </button>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {products.map((product) => (
          <li key={product.id} className="min-w-0">
            <InteractiveProductCard product={product} />
          </li>
        ))}
      </ul>
    </Container>
  );
}

function Heading({ title, count }: { title: string; count?: number }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <h1 className="font-display text-3xl text-brand-900 lg:text-section">{title}</h1>
      {count != null && (
        <span className="text-sm text-ink-muted">{formatProductCount(count)}</span>
      )}
    </div>
  );
}
