import Image from "next/image";
import Link from "next/link";

import type { CatalogBanner as Banner } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";
import { Slider } from "@/shared/ui/slider";

export function CatalogBanner({ banners }: { banners: Banner[] }) {
  if (banners.length === 0) return null;

  return (
    <section aria-labelledby="catalog-banner-heading" className="pt-8 lg:pt-10">
      <h2 id="catalog-banner-heading" className="sr-only">
        Рекламируемые товары
      </h2>

      <Container>
        <Slider
          label="Рекламируемые товары"
          count={banners.length}
          className="px-9 sm:px-12 lg:px-16"
        >
          {banners.map((banner, index) => (
            <li
              key={banner.id}
              aria-roledescription="slide"
              aria-label={`${index + 1} из ${banners.length}`}
              className="min-w-0 flex-[0_0_100%]"
            >
              <Link
                href={banner.href}
                className="group relative flex h-[200px] items-center overflow-hidden rounded-card bg-surface px-5 transition-shadow hover:shadow-md sm:h-[240px] sm:px-10 lg:h-[280px] lg:px-14"
              >
                <div className="relative z-10 max-w-[52%]">
                  <p className="font-display text-lg text-brand-900 uppercase sm:text-2xl lg:text-[2rem] lg:leading-tight">
                    {banner.title}
                  </p>
                  <p className="mt-3 text-xs font-semibold whitespace-pre-line text-brand-900 sm:text-sm lg:text-base">
                    {banner.subtitle}
                  </p>
                </div>

                <div className="absolute inset-y-2 right-2 w-[46%] sm:inset-y-3 sm:right-4">
                  <Image
                    src={banner.image}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 46vw, 700px"
                    className="object-contain object-right transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {banner.certifications.length > 0 && (
                  <span className="sr-only">
                    Защитные свойства:{" "}
                    {banner.certifications.map((item) => item.label).join(", ")}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </Slider>
      </Container>
    </section>
  );
}
