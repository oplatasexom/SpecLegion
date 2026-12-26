"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { catalogApi } from "@/shared/api/catalog-client";
import type { ProductReview } from "@/shared/api/types";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/field";
import { Modal } from "@/shared/ui/modal";
import { RatingInput } from "@/shared/ui/rating-input";
import { TextArea } from "@/shared/ui/textarea";

import {
  EMPTY_REVIEW,
  MAX_ASIDE,
  MAX_TEXT,
  validateReview,
  type ReviewErrors,
  type ReviewValues,
} from "../model/review-schema";

export function LeaveReview({
  slug,
  title,
  variant = "button",
  className,
  onCreated,
}: {
  slug: string;
  title: string;
  variant?: "button" | "link";
  className?: string;
  onCreated?: (review: ProductReview) => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<ReviewValues>(EMPTY_REVIEW);
  const [errors, setErrors] = useState<ReviewErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  function update(patch: Partial<ReviewValues>) {
    setValues((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch)) delete next[key as keyof ReviewValues];
      return next;
    });
    setFailure(null);
  }

  function close() {
    setOpen(false);
    setValues(EMPTY_REVIEW);
    setErrors({});
    setFailure(null);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    const found = validateReview(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setSubmitting(true);
    setFailure(null);

    const result = await catalogApi
      .POST("/products/{slug}/reviews", {
        params: { path: { slug } },
        body: {
          rating: values.rating,
          text: values.text.trim(),
          pros: values.pros.trim() || null,
          cons: values.cons.trim() || null,
        },
      })
      .catch(() => null);

    setSubmitting(false);
    if (!result) {
      setFailure(
        "Не удалось отправить отзыв. Проверьте соединение и повторите попытку.",
      );
      return;
    }
    const { data, error, response } = result;

    if (error || !data) {
      setFailure(
        response?.status === 409
          ? "Вы уже оставили отзыв об этом товаре"
          : ((error as { message?: string } | undefined)?.message ??
              "Не удалось отправить отзыв. Попробуйте ещё раз."),
      );
      return;
    }

    onCreated?.(data);
    router.refresh();
    close();
  }

  const trigger =
    variant === "link" ? (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className ?? "text-sm font-medium text-brand-500 hover:underline"}
      >
        Оставить отзыв
      </button>
    ) : (
      <Button variant="outline" onClick={() => setOpen(true)} className={className}>
        Оставить отзыв
      </Button>
    );

  return (
    <>
      {trigger}

      <Modal
        open={open}
        onOpenChange={(next) => (next ? setOpen(true) : close())}
        title="Отзыв о товаре"
        description={title}
        className="w-[min(34rem,calc(100vw-2rem))]"
      >
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <RatingInput
            value={values.rating}
            onChange={(rating) => update({ rating })}
            error={errors.rating}
          />

          <TextArea
            label="Отзыв"
            value={values.text}
            onChange={(event) => update({ text: event.target.value })}
            error={errors.text}
            hint={`${values.text.trim().length} из ${MAX_TEXT} символов`}
            placeholder="Как показал себя товар в работе, что понравилось, с чем пришлось смириться"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Достоинства"
              value={values.pros}
              onChange={(event) => update({ pros: event.target.value })}
              error={errors.pros}
              maxLength={MAX_ASIDE}
              placeholder="Необязательно"
            />
            <Field
              label="Недостатки"
              value={values.cons}
              onChange={(event) => update({ cons: event.target.value })}
              error={errors.cons}
              maxLength={MAX_ASIDE}
              placeholder="Необязательно"
            />
          </div>

          {failure && (
            <p role="alert" className="text-sm text-accent-500">
              {failure}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={submitting}>
              {submitting ? "Отправляем…" : "Отправить отзыв"}
            </Button>
            <button
              type="button"
              onClick={close}
              className="text-sm text-ink-muted transition-colors hover:text-brand-500"
            >
              Отмена
            </button>
          </div>

          <p className="text-xs text-ink-muted">
            Отзыв публикуется от имени вашего профиля. Отметку «подтверждённая покупка»
            ставим сами, если товар был в полученном заказе.
          </p>
        </form>
      </Modal>
    </>
  );
}
