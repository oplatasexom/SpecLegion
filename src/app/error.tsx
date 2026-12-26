"use client";

import { useEffect } from "react";

import { Container } from "@/shared/ui/container";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
      <h1 className="font-display text-3xl uppercase">Что-то пошло не так</h1>
      <p className="max-w-md text-ink-muted">
        Не удалось загрузить данные. Попробуйте обновить страницу — если ошибка
        повторится, напишите нам.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-btn bg-accent-500 px-6 py-3 font-medium text-white transition-colors hover:bg-accent-600"
      >
        Попробовать снова
      </button>
    </Container>
  );
}
