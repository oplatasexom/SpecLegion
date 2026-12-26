import type { Crumb } from "@/shared/ui/breadcrumbs";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { Container } from "@/shared/ui/container";

import { InfoNav, type InfoNavItem } from "./info-nav";

export function InfoPage({
  title,
  crumbs,
  nav,
  active,
  children,
}: {
  title: string;
  crumbs: Crumb[];
  nav?: readonly InfoNavItem[];
  active?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Container className="pt-4 lg:pt-6">
        <Breadcrumbs items={crumbs} />
      </Container>

      <Container className="pt-6 pb-8 lg:pt-10 lg:pb-12">
        <h1 className="font-display text-3xl text-brand-900 sm:text-4xl lg:text-panel">
          {title}
        </h1>
      </Container>

      <Container className="pb-12 lg:pb-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-14">
          {nav && nav.length > 0 && (
            <InfoNav items={nav} active={active} className="lg:w-[240px] lg:shrink-0" />
          )}

          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </Container>
    </>
  );
}
