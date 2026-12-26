export default function Loading() {
  return (
    <div
      className="flex min-h-dvh items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">Загрузка</span>
      <span className="size-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />
    </div>
  );
}
