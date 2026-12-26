import Image from "next/image";

import type { Partner } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";

export function Partners({ partners }: { partners: Partner[] }) {
  if (partners.length === 0) return null;

  return (
    <section aria-labelledby="partners-heading" className="py-6 lg:py-10">
      <Container>
        <h2 id="partners-heading" className="sr-only">
          Бренды, с которыми мы работаем
        </h2>

        <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {partners.map((partner, index) => (
            <li key={`${partner.id}-${index}`} className="min-w-0">
              <a
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                title={`${partner.name} — перейти на сайт бренда`}
                className="flex h-20 items-center justify-center rounded-card border border-line bg-surface px-4 transition-colors hover:border-brand-500"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={120}
                  height={48}
                  className="h-auto max-h-10 w-auto max-w-full opacity-50 transition-opacity duration-200 hover:opacity-100"
                />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
