import Image from "next/image";

import type { components } from "@/shared/api/generated/schema";
import { cn } from "@/shared/lib/cn";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

type UpcomingProduct = components["schemas"]["UpcomingProduct"];

export function Upcoming({ items }: { items: UpcomingProduct[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="upcoming-heading" className="py-12 lg:py-16">
      <Container>
        <div className="rounded-card bg-surface p-5 lg:p-10">
          <SectionHeading id="upcoming-heading">Скоро в продаже</SectionHeading>

          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <li
                key={item.id}
                className={cn("min-w-0", item.featured && "lg:col-span-2")}
              >
                <article className="relative flex h-full min-h-[306px] overflow-hidden rounded-card bg-canvas">
                  {item.featured ? (
                    <>
                      <div className="relative z-10 flex flex-col justify-center p-5">
                        <p className="text-xs text-ink-muted">{item.kicker}</p>
                        {item.article && (
                          <p className="text-xs text-ink-muted">Арт. {item.article}</p>
                        )}

                        <h3 className="mt-3 font-display text-2xl uppercase text-brand-900 lg:text-3xl">
                          {item.title}
                        </h3>

                        {item.subtitle && (
                          <p className="mt-3 text-sm text-brand-900">{item.subtitle}</p>
                        )}
                      </div>

                      <Image
                        src={item.image}
                        alt={item.title}
                        width={372}
                        height={306}
                        sizes="380px"
                        className="ml-auto h-full w-auto self-end object-contain object-right-bottom"
                      />
                    </>
                  ) : (
                    <>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 290px"
                        className="object-cover"
                      />

                      <div className="relative z-10 flex flex-col p-5">
                        <p className="text-xs text-white/80">{item.kicker}</p>
                        <h3 className="mt-2 font-display text-2xl uppercase text-white lg:text-3xl">
                          {item.title}
                        </h3>
                      </div>
                    </>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
