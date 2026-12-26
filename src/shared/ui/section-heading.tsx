import { cn } from "@/shared/lib/cn";

export function SectionHeading({
  id,
  children,
  className,
  as: Tag = "h2",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-display text-2xl uppercase text-brand-900 sm:text-3xl lg:text-section",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
