import Image from "next/image";

import { CollectionToggle } from "@/features/collections/ui/collection-toggle";
import type { Product } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { formatPrice } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Rating } from "@/shared/ui/rating";
import { Slider } from "@/shared/ui/slider";

export function Hero({ products }: { products: Product[] }) {
  if (products.length === 0) return null;

  return (
    <section className="relative overflow-hidden">
      <Container>
        <Slider
          label="Рекламируемые товары"
          count={products.length}
          prevClassName="bottom-2 left-1/2 top-auto -translate-x-full translate-y-0 lg:bottom-auto lg:-left-8 lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 3xl:-left-16"
          nextClassName="bottom-2 right-1/2 top-auto translate-x-full translate-y-0 lg:bottom-auto lg:-right-8 lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 3xl:-right-16"
        >
          {products.map((product, index) => {
            const title = product.shortTitle ?? product.title;
            const first = index === 0;

            return (
              <li
                key={product.id}
                aria-roledescription="slide"
                aria-label={`${index + 1} из ${products.length}`}
                className="min-w-0 flex-[0_0_100%]"
              >
                <div className="grid items-center gap-10 pt-6 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-6 lg:pb-24">
                  <div className="order-2 lg:order-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {product.badges.map((badge) => (
                        <Badge key={badge.kind} kind={badge.kind}>
                          {badge.label}
                        </Badge>
                      ))}
                    </div>

                    <Rating
                      value={product.rating.value}
                      count={product.rating.count}
                      className="mt-4"
                    />

                    {first ? (
                      <h1 className="mt-5 font-display text-3xl uppercase sm:text-5xl lg:text-hero">
                        {title}
                      </h1>
                    ) : (
                      <p className="mt-5 font-display text-3xl uppercase sm:text-5xl lg:text-hero">
                        {title}
                      </p>
                    )}

                    <p className="mt-5 max-w-md text-lg font-semibold whitespace-pre-line text-brand-900 sm:text-xl lg:text-2xl">
                      {product.subtitle}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <p className="text-2xl font-bold whitespace-nowrap lg:text-3xl">
                        {formatPrice(product.price)}
                      </p>

                      <Button
                        href={routes.product(product.slug)}
                        size="lg"
                        className="rounded-full"
                      >
                        Перейти к товару
                      </Button>

                      <div className="flex items-center gap-3">
                        <CollectionToggle kind="favorites" productId={product.id} />
                        <CollectionToggle kind="bookmarks" productId={product.id} />
                      </div>
                    </div>
                  </div>

                  <div className="relative order-1 lg:order-2">
                    <Image
                      src={product.images[0]!}
                      alt={`${title} — ${product.subtitle.replace(/\n/g, " ")}`}
                      width={920}
                      height={637}
                      priority={first}
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      className="mx-auto h-auto w-full max-w-[460px] object-contain lg:max-w-[620px]"
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </Slider>
      </Container>
    </section>
  );
}
