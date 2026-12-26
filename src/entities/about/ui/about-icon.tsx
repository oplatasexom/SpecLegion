import type { FC, SVGProps } from "react";

import Blueprint from "@/shared/assets/icons/about/icon-931-blueprint.svg";
import Chart from "@/shared/assets/icons/about/icon-937-chart.svg";
import Coding from "@/shared/assets/icons/about/icon-938-coding.svg";
import Calendar from "@/shared/assets/icons/about/icon-948-gear.svg";

const registry: Record<string, FC<SVGProps<SVGSVGElement>>> = {
  "icon-931-blueprint": Blueprint,
  "icon-937-chart": Chart,
  "icon-938-coding": Coding,
  "icon-948-gear": Calendar,
};

export function AboutIcon({ name, className }: { name: string; className?: string }) {
  const Icon = registry[name];
  if (!Icon) return null;

  return <Icon className={className} aria-hidden focusable="false" />;
}
