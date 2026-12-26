import { SpecTable } from "@/entities/product/ui/spec-table";
import type { ProductDetail } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

export function ProductInfo({ product }: { product: ProductDetail }) {
  return (
    <>
      <section
        id="description"
        aria-labelledby="description-heading"
        className="scroll-mt-28 py-10 lg:py-14"
      >
        <Container>
          <SectionHeading id="description-heading">Описание</SectionHeading>

          <div className="mt-6 max-w-3xl space-y-4">
            {product.description.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-ink">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="specs"
        aria-labelledby="specs-heading"
        className="scroll-mt-28 pb-10 lg:pb-14"
      >
        <Container>
          <SectionHeading id="specs-heading">Характеристики</SectionHeading>
          <SpecTable groups={product.specs} columns={2} className="mt-6 max-w-5xl" />
        </Container>
      </section>
    </>
  );
}
