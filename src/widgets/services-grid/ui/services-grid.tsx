import Image from "next/image";

import type { Service } from "@/shared/api/types";

export function ServicesGrid({ services }: { services: Service[] }) {
  if (services.length === 0) return null;

  return (
    <section aria-labelledby="services-grid-heading">
      <h2 id="services-grid-heading" className="sr-only">
        Услуги компании
      </h2>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li
            key={service.id}
            id={service.slug}
            className="scroll-mt-24 overflow-hidden rounded-card border border-line bg-surface"
          >
            <div className="relative aspect-3/2">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </div>

            <p className="p-5 font-semibold text-brand-900">{service.title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
