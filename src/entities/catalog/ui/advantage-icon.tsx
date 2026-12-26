import type { FC, SVGProps } from "react";

import Assortment from "@/shared/assets/icons/advantages/adv-assortment.svg";
import Branding from "@/shared/assets/icons/advantages/adv-branding.svg";
import Quality from "@/shared/assets/icons/advantages/adv-quality.svg";

const registry: Record<string, FC<SVGProps<SVGSVGElement>>> = {
  "adv-quality": Quality,
  "adv-branding": Branding,
  "adv-assortment": Assortment,
};

export function AdvantageIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = registry[name];
  if (!Icon) return null;

  return <Icon className={className} aria-hidden focusable="false" />;
}
