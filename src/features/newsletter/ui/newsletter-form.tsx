"use client";

import { useState } from "react";

import { api } from "@/shared/api/client";

type Status = "idle" | "sending" | "done" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const result = await api
      .POST("/newsletter/subscribe", {
        body: { email },
      })
      .catch(() => null);

    if (!result || result.error) {
      setStatus("error");
      setMessage("Не удалось подписаться. Попробуйте позже.");
      return;
    }

    setStatus("done");
    setMessage("Готово, письмо с подтверждением уже в пути.");
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2">
      <div className="flex">
        <label htmlFor="newsletter-email" className="sr-only">
          Ваш e-mail
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Ваш E-mail"
          className="h-11 min-w-0 flex-1 rounded-l-btn bg-surface px-4 text-brand-900 outline-none placeholder:text-ink-muted"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="h-11 shrink-0 rounded-r-btn bg-brand-500 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
        >
          {status === "sending" ? "Отправляем…" : "Подписаться"}
        </button>
      </div>

      <p
        aria-live="polite"
        className={
          status === "error" ? "text-sm text-accent-500" : "text-sm text-white/70"
        }
      >
        {message}
      </p>
    </form>
  );
}
