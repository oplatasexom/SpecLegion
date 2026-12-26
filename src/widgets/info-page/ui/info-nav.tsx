import Link from "next/link";

export type InfoNavItem = { label: string; href: string };

export function InfoNav({
  items,
  active,
  className,
}: {
  items: readonly InfoNavItem[];
  active?: string;
  className?: string;
}) {
  return (
    <nav aria-label="Разделы" className={className}>
      <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
        {items.map((item) => {
          const current = item.href === active;

          return (
            <li key={item.href}>
              {current ? (
                <span
                  aria-current="page"
                  className="block px-5 py-4 text-sm font-semibold text-brand-900"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="block px-5 py-4 text-sm text-ink-muted transition-colors hover:bg-chip hover:text-brand-500"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
