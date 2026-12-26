import { cn } from "@/shared/lib/cn";

export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: "div" | "section" | "header" | "footer" | "nav";
}) {
  return (
    <Tag
      className={cn("mx-auto w-full max-w-site px-4 sm:px-6 lg:px-10 3xl:px-0", className)}
    >
      {children}
    </Tag>
  );
}
