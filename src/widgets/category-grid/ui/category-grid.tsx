import type { Category } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";

import { CategoryCard } from "./category-card";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section aria-labelledby="categories-heading" className="py-12 lg:py-16">
      <Container>
        <h2 id="categories-heading" className="sr-only">
          Категории товаров
        </h2>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} className="min-w-0">
              <CategoryCard category={category} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
