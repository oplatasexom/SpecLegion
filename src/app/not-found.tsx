import Link from "next/link";

import { routes } from "@/shared/config/routes";
import { Container } from "@/shared/ui/container";

export default function NotFound() {
  return (
    <Container className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
      <p className="font-display text-7xl text-brand-500">404</p>
      <h1 className="font-display text-3xl uppercase">Страница не найдена</h1>
      <p className="max-w-md text-ink-muted">
        Возможно, товар снят с продажи или адрес введён с ошибкой.
      </p>
      <Link
        href={routes.catalog()}
        className="rounded-btn bg-accent-500 px-6 py-3 font-medium text-white transition-colors hover:bg-accent-600"
      >
        Перейти в каталог
      </Link>
    </Container>
  );
}
