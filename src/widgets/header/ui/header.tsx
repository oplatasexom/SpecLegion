import Link from "next/link";

import { CallModal } from "@/features/call-modal/ui/call-modal";
import { SearchOverlay } from "@/features/search/ui/search-overlay";
import type { Category, Contacts } from "@/shared/api/types";
import AccountIcon from "@/shared/assets/icons/ui/account.svg";
import LogoIcon from "@/shared/assets/icons/ui/logo.svg";
import { mainNav, routes } from "@/shared/config/routes";
import { Container } from "@/shared/ui/container";
import { IconButton } from "@/shared/ui/icon-button";

import { CatalogMenu } from "./catalog-menu";
import { HeaderActions } from "./header-actions";
import { MobileNav } from "./mobile-nav";
import { MobileMenu } from "./mobile-menu";

export function Header({
  categories,
  contacts,
}: {
  categories: Category[];
  contacts: Contacts;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 bg-canvas/90 backdrop-blur">
        <Container
          as="div"
          className="flex h-16 items-center gap-2 sm:gap-3 xl:h-[100px] xl:gap-6"
        >
          <div className="xl:hidden">
            <MobileMenu categories={categories} />
          </div>

          <Link
            href={routes.home()}
            aria-label="СпецЛегион — на главную"
            className="min-w-0 text-brand-900 transition-colors hover:text-brand-500"
          >
            <LogoIcon className="h-auto w-36 max-w-full sm:w-48" aria-hidden />
          </Link>

          <nav
            aria-label="Основная навигация"
            className="ml-10 hidden items-center gap-7 xl:flex"
          >
            <CatalogMenu categories={categories} />
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-nav font-medium text-brand-900 transition-colors hover:text-brand-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <HeaderActions className="ml-auto hidden shrink-0 items-center gap-2 sm:flex lg:gap-3" />

          <div className="ml-auto flex shrink-0 items-center sm:ml-6 sm:gap-1">
            <SearchOverlay />
            <CallModal contacts={contacts} />
            <IconButton href={routes.account()} label="Личный кабинет">
              <AccountIcon aria-hidden />
            </IconButton>
          </div>
        </Container>
      </header>
      <MobileNav />
    </>
  );
}
