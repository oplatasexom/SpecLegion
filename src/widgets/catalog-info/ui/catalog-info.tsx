import { AdvantageIcon } from "@/entities/catalog/ui/advantage-icon";
import type { CatalogDescription } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";

export function CatalogInfo({ description }: { description: CatalogDescription }) {
  return (
    <section aria-labelledby="catalog-info-heading" className="py-12 lg:py-16">
      <Container>
        <div className="rounded-card bg-surface p-6 sm:p-10 lg:p-14">
          <h2
            id="catalog-info-heading"
            className="max-w-5xl font-display text-lg leading-snug text-brand-900 uppercase sm:text-xl lg:text-2xl"
          >
            {description.title}
          </h2>

          <h3 className="mt-8 text-base font-semibold text-brand-900 lg:text-lg">
            {description.offeringsTitle}
          </h3>

          <ul className="mt-4 columns-1 gap-8 text-sm text-ink sm:columns-2 lg:columns-3">
            {description.offerings.map((item) => (
              <li key={item} className="mb-2 break-inside-avoid">
                {item}
              </li>
            ))}
          </ul>

          <h3 className="mt-10 text-base font-semibold text-brand-900 lg:text-lg">
            {description.advantagesTitle}
          </h3>

          <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {description.advantages.map((advantage) => (
              <li key={advantage.icon}>
                <AdvantageIcon
                  name={advantage.icon}
                  className="size-[70px] text-brand-900"
                />
                <h4 className="mt-4 text-sm text-brand-900 lg:text-base">
                  {advantage.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {advantage.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
