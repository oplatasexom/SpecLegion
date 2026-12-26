"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/shared/lib/cn";

const OPEN_DELAY = 120;
const CLOSE_DELAY = 80;
const EDGE = 8;

type Placement = "top" | "bottom";

export function Hint({
  label,
  content,
  children,
  className,
  triggerClassName,
}: {
  label: string;
  content: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  triggerClassName?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<Placement>("top");
  const [shift, setShift] = useState(0);

  const wrapper = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function schedule(next: boolean, delay: number) {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  }

  function toggle(next: boolean) {
    if (timer.current) clearTimeout(timer.current);
    setOpen(next);
  }

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (!open || !bubble.current || !wrapper.current) return;

    const anchor = wrapper.current.getBoundingClientRect();
    const box = bubble.current.getBoundingClientRect();

    const centered = anchor.left + anchor.width / 2 - box.width / 2;
    const maxRight = window.innerWidth - EDGE;

    if (centered < EDGE) setShift(EDGE - centered);
    else if (centered + box.width > maxRight) setShift(maxRight - (centered + box.width));
    else setShift(0);

    setPlacement(anchor.top - box.height - EDGE < 0 ? "bottom" : "top");
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <span
      ref={wrapper}
      className={cn("relative inline-flex", className)}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") schedule(true, OPEN_DELAY);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") schedule(false, CLOSE_DELAY);
      }}
    >
      <button
        type="button"
        aria-label={label}
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        onClick={() => toggle(!open)}
        onFocus={() => schedule(true, OPEN_DELAY)}
        onBlur={() => schedule(false, CLOSE_DELAY)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.stopPropagation();
            toggle(false);
          }
        }}
        className={cn(
          "cursor-help rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
          triggerClassName,
        )}
      >
        {children}
      </button>

      {open && (
        <span
          ref={bubble}
          id={id}
          role="tooltip"
          style={{
            transform: `translateX(calc(-50% + ${shift}px))`,
            [placement === "top" ? "bottom" : "top"]: "calc(100% + 8px)",
          }}
          className="pointer-events-none absolute left-1/2 z-30 w-56 rounded-btn bg-brand-900 px-3 py-2 text-left text-xs leading-snug text-white shadow-lg"
        >
          {content}
          <HintArrow placement={placement} shift={shift} />
        </span>
      )}
    </span>
  );
}

function HintArrow({ placement, shift }: { placement: Placement; shift: number }) {
  return (
    <span
      aria-hidden
      style={{
        transform: `translateX(calc(-50% - ${shift}px)) rotate(45deg)`,
        [placement === "top" ? "bottom" : "top"]: "-3px",
      }}
      className="absolute left-1/2 size-2 bg-brand-900"
    />
  );
}
