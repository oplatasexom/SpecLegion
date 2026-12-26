import CheckCircleIcon from "@/shared/assets/icons/actions/check-circle.svg";
import type { OrderTracking as Tracking } from "@/shared/api/types";
import { cn } from "@/shared/lib/cn";
import { formatDateTime } from "@/shared/lib/format";

export function OrderTracking({ tracking }: { tracking: Tracking }) {
  return (
    <ol className="space-y-0">
      {tracking.steps.map((step, index) => {
        const last = index === tracking.steps.length - 1;

        return (
          <li key={step.status} className="flex gap-3">
            <div className="flex flex-col items-center">
              {step.done ? (
                <CheckCircleIcon
                  className="size-6 shrink-0 text-success-500"
                  aria-hidden
                />
              ) : (
                <span
                  aria-hidden
                  className="mt-0.5 inline-block size-5 shrink-0 rounded-full border-2 border-line bg-surface"
                />
              )}

              {!last && (
                <span
                  aria-hidden
                  className={cn(
                    "w-0.5 flex-1",
                    step.done ? "bg-success-500/40" : "bg-line",
                  )}
                />
              )}
            </div>

            <div className={cn("min-w-0 flex-1", last ? "pb-0" : "pb-6")}>
              <p
                className={cn(
                  "text-sm",
                  step.done ? "font-medium text-brand-900" : "text-ink-muted",
                )}
              >
                {step.title}
              </p>

              {step.at && (
                <p className="mt-0.5 text-xs text-ink-muted">
                  {formatDateTime(step.at)}
                </p>
              )}

              {step.note && <p className="mt-1 text-xs text-brand-500">{step.note}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
