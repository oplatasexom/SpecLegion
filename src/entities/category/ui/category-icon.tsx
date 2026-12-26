import type { FC, SVGProps } from "react";

import Cat01 from "@/shared/assets/icons/categories/cat-01-spetsodezhda.svg";
import Cat02 from "@/shared/assets/icons/categories/cat-02-spetsobuv.svg";
import Cat03 from "@/shared/assets/icons/categories/cat-03-sredstva-zashchity.svg";
import Cat04 from "@/shared/assets/icons/categories/cat-04-zashchita-ruk.svg";
import Cat05 from "@/shared/assets/icons/categories/cat-05-pozharnoe-oborudovanie.svg";
import Cat06 from "@/shared/assets/icons/categories/cat-06-hoztovary.svg";
import Cat07 from "@/shared/assets/icons/categories/cat-07-instrumenty.svg";
import Cat08 from "@/shared/assets/icons/categories/cat-08-stroymaterialy.svg";
import Cat09 from "@/shared/assets/icons/categories/cat-09-zapchasti.svg";
import Cat10 from "@/shared/assets/icons/categories/cat-10-ohrana-truda.svg";
import Cat11 from "@/shared/assets/icons/categories/cat-11-oborudovanie.svg";
import Cat12 from "@/shared/assets/icons/categories/cat-12-blagoustroystvo.svg";

const registry: Record<string, FC<SVGProps<SVGSVGElement>>> = {
  "cat-01-spetsodezhda": Cat01,
  "cat-02-spetsobuv": Cat02,
  "cat-03-sredstva-zashchity": Cat03,
  "cat-04-zashchita-ruk": Cat04,
  "cat-05-pozharnoe-oborudovanie": Cat05,
  "cat-06-hoztovary": Cat06,
  "cat-07-instrumenty": Cat07,
  "cat-08-stroymaterialy": Cat08,
  "cat-09-zapchasti": Cat09,
  "cat-10-ohrana-truda": Cat10,
  "cat-11-oborudovanie": Cat11,
  "cat-12-blagoustroystvo": Cat12,
};

export function CategoryIcon({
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
