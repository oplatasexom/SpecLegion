import type { DeliveryIcon, DeliveryOption } from "@/shared/api/types";
import CourierIcon from "@/shared/assets/icons/delivery/courier.svg";
import ExchangeIcon from "@/shared/assets/icons/delivery/exchange.svg";
import InvoiceIcon from "@/shared/assets/icons/delivery/invoice.svg";
import PickupIcon from "@/shared/assets/icons/delivery/pickup.svg";
import TransportIcon from "@/shared/assets/icons/delivery/transport.svg";
import WarrantyIcon from "@/shared/assets/icons/delivery/warranty.svg";
import { cn } from "@/shared/lib/cn";

const registry: Record<DeliveryIcon, typeof PickupIcon> = {
  pickup: PickupIcon,
  courier: CourierIcon,
  transport: TransportIcon,
  invoice: InvoiceIcon,
  warranty: WarrantyIcon,
  exchange: ExchangeIcon,
};

export function DeliveryList({
  items,
  className,
}: {
  items: DeliveryOption[];
  className?: string;
}) {
  if (items.length === 0) return null;

  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => {
        const Icon = registry[item.icon];
        if (!Icon) return null;

        return (
          <li key={item.title} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-medium text-brand-900">{item.title}</p>
              <p className="text-xs text-ink-muted">{item.note}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
