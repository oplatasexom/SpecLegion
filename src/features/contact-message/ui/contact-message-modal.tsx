"use client";

import Link from "next/link";
import { useState } from "react";

import { catalogApi } from "@/shared/api/catalog-client";
import { routes } from "@/shared/config/routes";
import { formatPhoneInput, phoneDigits } from "@/shared/lib/phone";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/field";
import { Modal } from "@/shared/ui/modal";
import { Switch } from "@/shared/ui/switch";
import { TextArea } from "@/shared/ui/textarea";

import {
  EMPTY_CONTACT_MESSAGE,
  MAX_MESSAGE,
  toContactMessage,
  validateContactMessage,
  type ContactMessageErrors,
  type ContactMessageValues,
} from "../model/message-schema";

export function ContactMessageModal({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<ContactMessageValues>(EMPTY_CONTACT_MESSAGE);
  const [errors, setErrors] = useState<ContactMessageErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function update(patch: Partial<ContactMessageValues>) {
    setValues((prev) => ({ ...prev, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch))
        delete next[key as keyof ContactMessageValues];
      return next;
    });
    setFailure(null);
  }

  function close() {
    setOpen(false);
    setValues(EMPTY_CONTACT_MESSAGE);
    setErrors({});
    setFailure(null);
    setSent(false);
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();

    const found = validateContactMessage(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setSubmitting(true);
    setFailure(null);

    const result = await catalogApi
      .POST("/contacts/message", {
        body: toContactMessage(values),
      })
      .catch(() => null);

    setSubmitting(false);

    if (!result || result.error) {
      setFailure("Не удалось отправить сообщение. Попробуйте позвонить.");
      return;
    }

    setSent(true);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} className={className}>
        Написать сообщение
      </Button>

      <Modal
        open={open}
        onOpenChange={(next) => (next ? setOpen(true) : close())}
        title="Написать сообщение"
        description={
          sent ? undefined : "Ответим на почту или перезвоним в рабочее время"
        }
        className="max-h-[calc(100dvh-2rem)] w-[min(34rem,calc(100vw-2rem))] overflow-y-auto"
      >
        {sent ? (
          <div className="flex flex-col gap-4">
            <p className="text-brand-900">
              Сообщение отправлено. Менеджер свяжется с вами по указанному номеру.
            </p>
            <Button onClick={close}>Закрыть</Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <Field
              label="Имя"
              value={values.name}
              onChange={(event) => update({ name: event.target.value })}
              error={errors.name}
              placeholder="Как к вам обращаться"
              autoComplete="name"
            />

            <Field
              label="Телефон"
              type="tel"
              inputMode="tel"
              value={formatPhoneInput(values.phone)}
              onChange={(event) => update({ phone: phoneDigits(event.target.value) })}
              error={errors.phone}
              placeholder="+7 (___) ___-__-__"
              autoComplete="tel"
            />

            <Field
              label="Почта"
              type="email"
              value={values.email}
              onChange={(event) => update({ email: event.target.value })}
              error={errors.email}
              hint="Необязательно — но так пришлём ответ письмом"
              placeholder="name@company.ru"
              autoComplete="email"
            />

            <TextArea
              label="Сообщение"
              value={values.message}
              onChange={(event) => update({ message: event.target.value })}
              error={errors.message}
              hint={`${values.message.trim().length} из ${MAX_MESSAGE} символов`}
              placeholder="Что нужно подобрать, в каком количестве и к какому сроку"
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
                {submitting ? "Отправляем…" : "Отправить"}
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
        )}
      </Modal>
    </>
  );
}
