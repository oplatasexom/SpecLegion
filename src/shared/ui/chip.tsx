import Link from "next/link";

import { cn } from "@/shared/lib/cn";

export function Chip({
  href,
  active = false,
  children,
  className,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "relative z-10 inline-flex items-center rounded-chip px-2.5 py-1 text-sm transition-colors",
        active
          ? "bg-brand-500 text-white"
          : "bg-chip text-ink-muted hover:bg-brand-50 hover:text-brand-500",
        className,
      )}
    >
      {children}
    </Link>
  );
}
