import { cn } from "@/shared/lib/cn";

export function Select({
  options,
  className,
  ...select
}: {
  options: { value: string; label: string }[];
  className?: string;
} & Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className" | "children">) {
  return (
    <span className={cn("relative inline-flex items-center", className)}>
      <select
        {...select}
        className="w-full cursor-pointer appearance-none rounded-btn border border-line bg-surface py-2.5 pr-9 pl-3 text-sm text-brand-900 transition-colors outline-none hover:border-brand-500 focus-visible:border-brand-500"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute right-3 size-4 text-brand-900"
      >
        <path
          d="M6 9l6 6 6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
