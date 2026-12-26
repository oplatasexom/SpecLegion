import Link from "next/link";

import { cn } from "@/shared/lib/cn";

const base =
  "relative inline-flex items-center justify-center rounded-full text-brand-900 transition-colors hover:text-brand-500 disabled:pointer-events-none disabled:opacity-50";

const sizes = {
  md: "size-10 [&_svg]:size-6",
  lg: "size-12 [&_svg]:size-8",
} as const;

type Props = {
  label: string;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

export function IconButton({
  label,
  size = "md",
  className,
  children,
  href,
  ...rest
}: Props &
  (
    | ({ href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className">)
    | ({ href?: undefined } & Omit<
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        "className"
      >)
  )) {
  const classes = cn(base, sizes[size], className);

  if (href !== undefined) {
    return (
      <Link
        href={href}
        aria-label={label}
        title={label}
        className={classes}
        {...(rest as Omit<React.ComponentProps<typeof Link>, "href" | "className">)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
