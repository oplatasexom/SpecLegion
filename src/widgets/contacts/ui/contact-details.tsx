import { ContactMessageModal } from "@/features/contact-message/ui/contact-message-modal";
import type { Contacts } from "@/shared/api/types";
import ClockIcon from "@/shared/assets/icons/actions/clock.svg";
import MapPinIcon from "@/shared/assets/icons/actions/map-pin.svg";
import CallIcon from "@/shared/assets/icons/ui/call-phone.svg";
import MailIcon from "@/shared/assets/icons/ui/mail.svg";

import { OfficeMap } from "./office-map";

export function ContactDetails({ contacts }: { contacts: Contacts }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col gap-6">
        <Row icon={MapPinIcon} title="Адрес">
          <p className="text-brand-900">{contacts.address}</p>
        </Row>

        <Row icon={CallIcon} title="Телефоны">
          {contacts.phones.map((phone) => (
            <p key={phone.phoneHref}>
              <a
                href={`tel:${phone.phoneHref}`}
                className="text-lg font-semibold text-brand-900 transition-colors hover:text-brand-500"
              >
                {phone.phone}
              </a>
              {phone.label && (
                <span className="ml-2 text-sm text-ink-muted">{phone.label}</span>
              )}
            </p>
          ))}
        </Row>

        <Row icon={MailIcon} title="Почта">
          <a
            href={`mailto:${contacts.email}`}
            className="text-brand-900 transition-colors hover:text-brand-500"
          >
            {contacts.email}
          </a>
        </Row>

        <Row icon={ClockIcon} title="Режим работы">
          <p className="text-brand-900">{contacts.workingHours}</p>
        </Row>

        <ContactMessageModal className="self-start" />
      </div>

      <OfficeMap address={contacts.address} lat={contacts.lat} lon={contacts.lon} />
    </div>
  );
}

function Row({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
        <Icon className="size-5" />
      </span>

      <div className="min-w-0">
        <p className="text-xs text-ink-muted">{title}</p>
        <div className="mt-1 space-y-1">{children}</div>
      </div>
    </div>
  );
}
