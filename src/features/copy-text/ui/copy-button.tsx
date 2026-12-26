"use client";

import { useState } from "react";

import CopyIcon from "@/shared/assets/icons/actions/copy.svg";
import { cn } from "@/shared/lib/cn";

export function CopyButton({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("done");
    } catch {
      setState("failed");
    }

    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm text-brand-500 transition-colors hover:text-brand-600",
        className,
      )}
    >
      <CopyIcon className="size-4" aria-hidden />
      <span aria-live="polite">
        {state === "done"
          ? "Скопировано"
          : state === "failed"
            ? "Не вышло — скопируйте вручную"
            : "Скопировать"}
      </span>
    </button>
  );
}
