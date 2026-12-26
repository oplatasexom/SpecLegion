"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { routes } from "@/shared/config/routes";
import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/shared/ui/checkbox";
import { Field } from "@/shared/ui/field";
import { FileInput } from "@/shared/ui/file-input";
import { Modal } from "@/shared/ui/modal";
import { RatingInput } from "@/shared/ui/rating-input";
import { Switch } from "@/shared/ui/switch";
import { TextArea } from "@/shared/ui/textarea";

import {
  EMPTY_COMPANY_REVIEW,
  FILE_ACCEPT,
  MAX_TEXT,
  companyReviewToForm,
  validateCompanyReview,
  type CompanyReviewErrors,
  type CompanyReviewValues,
} from "../model/review-schema";

export function LeaveCompanyReview({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<CompanyReviewValues>(EMPTY_COMPANY_REVIEW);
  const [errors, setErrors] = useState<CompanyReviewErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  function update(patch: Partial<CompanyReviewValues>) {
    setValues((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch))
        delete next[key as keyof CompanyReviewValues];
      return next;
    });
    setFailure(null);
  }

  function close() {
    setOpen(false);
    setValues(EMPTY_COMPANY_REVIEW);
    setErrors({});
    setFailure(null);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    const found = validateCompanyReview(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setSubmitting(true);
    setFailure(null);

    const response = await fetch("/api/v1/reviews", {
      method: "POST",
      body: companyReviewToForm(values),
    }).catch(() => null);

    setSubmitting(false);

    if (!response?.ok) {
      setFailure("Не удалось отправить отзыв. Попробуйте ещё раз.");
      return;
    }

    router.refresh();
    close();
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} className={className}>
        Оставить отзыв
      </Button>

      <Modal
        open={open}
        onOpenChange={(next) => (next ? setOpen(true) : close())}
        title="Отзыв о компании"
        description="Расскажите, как прошла работа с нами — что понравилось, а что стоит поправить"
        className="max-h-[calc(100dvh-2rem)] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto"
      >
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <Field
            label="Имя"
            value={values.author}
            onChange={(event) => update({ author: event.target.value })}
            error={errors.author}
            placeholder="Как к вам обращаться"
            autoComplete="name"
          />

          <div>
            <Checkbox
              label="Пишу от лица компании"
              checked={values.fromCompany}
              onChange={(event) =>
                update({
                  fromCompany: event.target.checked,
                  company: event.target.checked ? values.company : "",
                })
              }
            />

            {values.fromCompany && (
              <Field
                className="mt-2"
                label="Организация"
                value={values.company}
                onChange={(event) => update({ company: event.target.value })}
                error={errors.company}
                placeholder="ООО «Ваша компания»"
                autoComplete="organization"
              />
            )}
          </div>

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
            placeholder="Что заказывали, как прошла отгрузка, с чем помогли менеджеры"
          />

          <FileInput
            label="Файл"
            accept={FILE_ACCEPT}
            file={values.file}
            onChange={(file) => update({ file })}
            error={errors.file}
            hint="Фотография или благодарственное письмо, до 10 МБ"
          />

          <Switch
            checked={values.consent}
            onChange={(consent) => update({ consent })}
            label="Согласие на обработку персональных данных"
            error={errors.consent}
          >
            Я соглашаюсь на{" "}
            <Link
              href={routes.policy()}
              target="_blank"
              className="text-brand-500 underline underline-offset-2 hover:text-brand-600"
            >
              обработку персональных данных
            </Link>
          </Switch>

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
        </form>
      </Modal>
    </>
  );
}
