import { env } from "@/shared/config/env";

export function absoluteUrl(path: string): string {
  return new URL(path, env.NEXT_PUBLIC_SITE_URL).toString();
}

const VARIANT_KEYS = [
  "q",
  "brand",
  "type",
  "availability",
  "offer",
  "priceMin",
  "priceMax",
  "sort",
  "page",
] as const;

export function isFilteredCatalog(
  searchParams: Record<string, string | string[] | undefined>,
): boolean {
  return VARIANT_KEYS.some((key) => {
    const value = searchParams[key];
    if (value == null) return false;
    return Array.isArray(value) ? value.length > 0 : value !== "";
  });
}

export function catalogRobots(filtered: boolean) {
  return filtered ? { index: false, follow: true } : { index: true, follow: true };
}

type Crumb = { label: string; href?: string };

export function breadcrumbList(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}
