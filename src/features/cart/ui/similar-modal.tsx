"use client";

import { useQuery } from "@tanstack/react-query";

import { catalogApi } from "@/shared/api/catalog-client";
import type { ProductSummary } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatPrice } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Modal } from "@/shared/ui/modal";

export function SimilarModal({
  product,
  onClose,
}: {
  product: ProductSummary | null;
  onClose: () => void;
}) {
  const slug = product?.slug;

  const { data, isPending, isError } = useQuery({
    queryKey: ["similar", slug],
    enabled: slug != null,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await catalogApi.GET("/products/{slug}/related", {
        params: { path: { slug: slug! }, query: { kind: "similar", limit: 6 } },
      });
      if (error || !data) throw new Error("Не удалось загрузить похожие товары");
      return data.items;
    },
  });

  const items = data ?? [];

  return (
    <Modal
      open={product != null}
      onOpenChange={(open) => !open && onClose()}
      title="Похожие товары"
      description={product ? `Замена для «${product.title}»` : undefined}
      className="w-[min(40rem,calc(100vw-2rem))]"
    >
      {isPending && (
        <p className="py-6 text-center text-sm text-ink-muted">Загружаем…</p>
      )}

      {isError && (
        <p className="py-6 text-center text-sm text-ink-muted">
          Не удалось загрузить похожие товары. Попробуйте позже.
        </p>
      )}

      {!isPending && !isError && items.length === 0 && (
        <p className="py-6 text-center text-sm text-ink-muted">
          Замены пока нет. Напишите нам — подберём аналог вручную.
        </p>
      )}

      {items.length > 0 && (
        <ul className="max-h-[60vh] space-y-3 overflow-y-auto">
          {items.map((item) => (
            <li key={item.id}>
              <SimilarRow product={item} />
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

function SimilarRow({ product }: { product: ProductSummary }) {
  return (
    <div className="flex items-center gap-3 rounded-chip border border-line p-3">
      <img
        src={product.images[0]!}
        alt=""
        className="size-16 shrink-0 rounded-chip bg-canvas object-contain p-1"
      />

      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-sm text-brand-900">{product.title}</p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <span className="text-sm font-bold text-brand-900">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-ink-muted line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
          {product.stockLabel && (
            <span className="text-xs text-accent-600">{product.stockLabel}</span>
          )}
        </p>
      </div>

      <Button
        href={routes.product(product.slug)}
        variant="outline"
        className="h-9 shrink-0 px-4 text-sm"
      >
        Открыть
      </Button>
    </div>
  );
}
