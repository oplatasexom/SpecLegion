import Image from "next/image";

import { AboutIcon } from "@/entities/about/ui/about-icon";
import type { About as AboutData } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

const detailsClassName =
  "mt-10 inline-flex h-12 items-center rounded-full border border-white/60 px-8 text-base font-medium text-white transition-colors hover:bg-white hover:text-brand-500";

export function About({ about }: { about: AboutData }) {
  return (
    <section aria-labelledby="about-heading" className="py-12 lg:py-16">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-500 p-6 sm:p-10 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,620px)] lg:gap-16">
            <div className="flex flex-col text-white">
              <SectionHeading id="about-heading" className="text-white lg:text-panel">
                {about.title}
              </SectionHeading>

              <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-white sm:text-lg lg:text-xl lg:leading-[1.5]">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="lg:mt-auto lg:pt-10">
                {about.facts.length > 0 && (
                  <ul className="mt-10 flex flex-wrap gap-x-14 gap-y-4 lg:mt-0">
                    {about.facts.map((fact) => (
                      <li key={fact.icon} className="flex items-center gap-3">
                        <AboutIcon
                          name={fact.icon}
                          className="size-9 shrink-0 text-white"
                        />
                        <span className="text-base text-white">{fact.label}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {about.detailsUrl ? (
                  <a href={about.detailsUrl} className={detailsClassName}>
                    Подробности
                  </a>
                ) : (
                  <button
                    type="button"
                    aria-disabled="true"
                    title="Страница появится позже"
                    className={`${detailsClassName} cursor-default`}
                  >
                    Подробности
                  </button>
                )}
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] lg:aspect-[0.94]">
                <Image
                  src={about.image}
                  alt="Сотрудник в средствах индивидуальной защиты на производстве"
                  fill
                  sizes="(max-width: 1024px) 90vw, 620px"
                  className="object-cover"
                />

                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-[22%] w-[36%] rounded-br-[1.5rem] bg-brand-500 lg:h-[27%]"
                />
                <span
                  aria-hidden
                  className="absolute right-0 bottom-0 h-[20%] w-[37%] rounded-tl-[1.5rem] bg-brand-500 lg:h-[26%]"
                />
              </div>

              {about.certificates[0] && (
                <p className="absolute top-1 left-0 flex max-w-[19rem] items-center gap-3 rounded-2xl bg-surface p-4 text-sm leading-snug text-brand-900 shadow-lg lg:top-2 lg:-left-4">
                  <AboutIcon
                    name={about.certificates[0].icon}
                    className="size-9 shrink-0 text-brand-900"
                  />
                  {about.certificates[0].text}
                </p>
              )}

              {about.certificates[1] && (
                <p className="absolute right-0 bottom-2 flex max-w-[22rem] items-center gap-3 rounded-2xl bg-surface p-4 text-sm leading-snug text-brand-900 shadow-lg lg:-right-8 lg:bottom-6">
                  <AboutIcon
                    name={about.certificates[1].icon}
                    className="size-9 shrink-0 text-brand-900"
                  />
                  {about.certificates[1].text}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
