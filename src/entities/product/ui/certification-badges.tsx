"use client";

import type { Certification, CertificationCode } from "@/shared/api/types";
import K20Badge from "@/shared/assets/icons/badges/badge-k20.svg";
import LeatherBadge from "@/shared/assets/icons/badges/badge-leather.svg";
import MizBadge from "@/shared/assets/icons/badges/badge-miz.svg";
import Mun200Badge from "@/shared/assets/icons/badges/badge-mun200.svg";
import NmBadge from "@/shared/assets/icons/badges/badge-nm.svg";
import NsBadge from "@/shared/assets/icons/badges/badge-ns.svg";
import Shch20Badge from "@/shared/assets/icons/badges/badge-shch20.svg";
import TnBadge from "@/shared/assets/icons/badges/badge-tn.svg";
import { Hint } from "@/shared/ui/hint";

const registry: Record<CertificationCode, typeof LeatherBadge> = {
  leather: LeatherBadge,
  tn: TnBadge,
  mun200: Mun200Badge,
  miz: MizBadge,
  ns: NsBadge,
  nm: NmBadge,
  k20: K20Badge,
  shch20: Shch20Badge,
};

export function CertificationBadges({
  items,
  className,
}: {
  items: Certification[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => {
        const Icon = registry[item.code];
        if (!Icon) return null;

        return (
          <li key={item.code}>
            <Hint
              label={item.label}
              content={
                <>
                  <span className="block font-medium">{item.label}</span>
                  <span className="mt-1 block text-white/80">{item.description}</span>
                </>
              }
              triggerClassName="block"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-surface text-brand-900 shadow-sm transition-shadow hover:shadow-md">
                <Icon className="h-8 w-auto" aria-hidden />
              </span>
            </Hint>
          </li>
        );
      })}
    </ul>
  );
}
