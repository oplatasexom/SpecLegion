"use client";

import { useState } from "react";

import type { Contacts } from "@/shared/api/types";
import CallIcon from "@/shared/assets/icons/ui/call-phone.svg";
import { useIsTouchDevice } from "@/shared/lib/use-media-query";
import { IconButton } from "@/shared/ui/icon-button";
import { Modal } from "@/shared/ui/modal";

export function CallModal({ contacts }: { contacts: Contacts }) {
  const [open, setOpen] = useState(false);
  const isTouch = useIsTouchDevice();

  return (
    <>
      <IconButton label="Позвонить нам" onClick={() => setOpen(true)}>
        <CallIcon aria-hidden />
      </IconButton>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Свяжитесь с нами"
        description={contacts.workingHours}
      >
        <div className="flex flex-col gap-4">
          {contacts.phones.map((phone) => (
            <div key={phone.phoneHref}>
              {phone.label && <p className="text-xs text-ink-muted">{phone.label}</p>}
              <a
                href={`tel:${phone.phoneHref}`}
                className="font-display text-3xl tracking-wide text-brand-900 transition-colors hover:text-brand-500"
              >
                {phone.phone}
              </a>
            </div>
          ))}

          <a
            href={`mailto:${contacts.email}`}
            className="text-ink-muted transition-colors hover:text-brand-500"
          >
            {contacts.email}
          </a>

          {isTouch && (
            <a
              href={`tel:${contacts.phones[0]!.phoneHref}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-btn bg-accent-500 px-6 font-medium text-white transition-colors hover:bg-accent-600"
            >
              <CallIcon className="size-5" aria-hidden />
              Позвонить
            </a>
          )}
        </div>
      </Modal>
    </>
  );
}
