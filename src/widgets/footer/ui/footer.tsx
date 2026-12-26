import Link from "next/link";

import { NewsletterForm } from "@/features/newsletter/ui/newsletter-form";
import type { Category, Contacts, Service } from "@/shared/api/types";
import { footerInfoNav, routes } from "@/shared/config/routes";
import { Container } from "@/shared/ui/container";

const linkClass = "text-sm text-white/60 transition-colors hover:text-white";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <ul className="mt-4 flex flex-col gap-3">{children}</ul>
    </div>
  );
}

export function Footer({
  categories,
  services,
  contacts,
}: {
  categories: Category[];
  services: Service[];
  contacts: Contacts;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8">
      <div className="bg-[#2b2b2b]">
        <Container className="flex flex-col items-center justify-center gap-6 py-8 md:flex-row md:gap-12">
          <p className="text-center text-lg font-semibold text-white md:text-xl">
            Будьте в курсе наших акций и новостей
          </p>
          <NewsletterForm />
        </Container>
      </div>

      <div className="bg-[#3a3a3a]">
        <Container className="py-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <Column title="Каталог">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={routes.catalog(category.slug)} className={linkClass}>
                    {category.title}
                  </Link>
                </li>
              ))}
            </Column>

            <Column title="Услуги">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={routes.service(service.slug)} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </Column>

            <Column title="Информация">
              {footerInfoNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </Column>

            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs text-white/50">Телефон:</p>
                {contacts.phones.map((phone) => (
                  <a
                    key={phone.phoneHref}
                    href={`tel:${phone.phoneHref}`}
                    className="block text-xl font-bold text-white transition-colors hover:text-brand-500"
                  >
                    {phone.phone}
                  </a>
                ))}
              </div>

              <div>
                <p className="text-xs text-white/50">Email:</p>
                <a
                  href={`mailto:${contacts.email}`}
                  className="text-white transition-colors hover:text-brand-500"
                >
                  {contacts.email}
                </a>
              </div>

              <div>
                <p className="text-xs text-white/50">Адрес:</p>
                <p className="text-white">{contacts.address}</p>
                <p className="mt-1 text-sm text-white/60">{contacts.workingHours}</p>
              </div>
            </div>
          </div>
        </Container>

        <div className="border-t border-white/10">
          <Container className="flex flex-col items-center gap-1 py-6 text-center">
            <p className="text-xs text-white/50">2010–{year} ©Спецлегион</p>
            <p className="text-xs text-white/50">
              Цены, указанные на сайте, не являются публичной офертой.
            </p>
          </Container>
        </div>
      </div>
    </footer>
  );
}
