import Link from "next/link";

import type { ContentLink } from "@/shared/api/types";

export function RichText({ text, links }: { text: string; links?: ContentLink[] }) {
  if (!links || links.length === 0) return <>{text}</>;

  const sorted = [...links].sort((a, b) => b.label.length - a.label.length);
  const byLabel = new Map(sorted.map((link) => [link.label, link.href]));
  const pattern = new RegExp(
    `(${sorted.map((link) => escape(link.label)).join("|")})`,
    "g",
  );

  return (
    <>
      {text.split(pattern).map((part, index) => {
        const href = byLabel.get(part);
        if (!href) return part;

        return (
          <ContentAnchor key={`${part}-${index}`} href={href}>
            {part}
          </ContentAnchor>
        );
      })}
    </>
  );
}

function ContentAnchor({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const className = "text-brand-500 underline underline-offset-2 hover:text-brand-600";

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");

  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}

function escape(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
