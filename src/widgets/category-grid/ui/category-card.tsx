import Link from "next/link";

import { CategoryIcon } from "@/entities/category/ui/category-icon";
import type { Category } from "@/shared/api/types";
import { routes } from "@/shared/config/routes";
import { Chip } from "@/shared/ui/chip";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="group relative flex h-full flex-col rounded-card border border-line bg-surface p-6 transition-colors hover:border-brand-500">
      <CategoryIcon
        name={category.icon}
        className="size-[70px] text-brand-900 transition-colors group-hover:text-brand-500"
      />

      <h3 className="mt-4 text-lg font-semibold text-brand-900 transition-colors group-hover:text-brand-500">
        <Link
          href={routes.catalog(category.slug)}
          className="outline-none after:absolute after:inset-0 after:content-['']"
        >
          {category.title}
        </Link>
      </h3>

      {category.subcategories.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {category.subcategories.map((sub) => (
            <li key={sub.slug}>
              <Chip href={routes.catalog(category.slug, sub.slug)}>{sub.title}</Chip>
            </li>
          ))}
        </ul>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute right-6 bottom-6 inline-flex size-11 items-center justify-center rounded-full bg-brand-500 text-white opacity-0 transition-opacity group-hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-5">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </article>
  );
}
