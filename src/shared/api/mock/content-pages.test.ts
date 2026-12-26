import { describe, expect, it } from "vitest";

import type { ContentBlock, ContentLink, ContentPageSlug } from "@/shared/api/types";

import { contentPage, contentPages } from "./content-pages";

const SLUGS: ContentPageSlug[] = [
  "company",
  "policy",
  "help",
  "payment",
  "delivery",
  "warranty",
];

function linkedTexts(blocks: ContentBlock[]): { text: string; links: ContentLink[] }[] {
  const found: { text: string; links: ContentLink[] }[] = [];

  const push = (text: string, links?: ContentLink[]) => {
    if (links && links.length > 0) found.push({ text, links });
  };

  for (const block of blocks) {
    if (block.type === "paragraph") push(block.text, block.links);

    if (block.type === "list") {
      for (const item of block.items) {
        push(item.text, item.links);
        for (const nested of item.items ?? []) push(nested.text, nested.links);
      }
    }

    if (block.type === "steps") {
      for (const step of block.items) push(step.text, step.links);
    }
  }

  return found;
}

describe("реестр текстовых страниц", () => {
  it("отдаёт страницу на каждый адрес из контракта", () => {
    for (const slug of SLUGS) {
      const page = contentPage(slug);

      expect(page, slug).not.toBeNull();
      expect(page!.slug).toBe(slug);
      expect(page!.title.length).toBeGreaterThan(0);
      expect(page!.blocks.length).toBeGreaterThan(0);
    }
  });

  it("не отдаёт ничего на чужой адрес — маршрут ответит 404", () => {
    expect(contentPage("offer")).toBeNull();
    expect(contentPage("")).toBeNull();
  });

  it("ставит ссылки на подписи, которые есть в тексте", () => {
    for (const slug of SLUGS) {
      for (const { text, links } of linkedTexts(contentPage(slug)!.blocks)) {
        for (const link of links) {
          expect(text, `${slug}: «${link.label}»`).toContain(link.label);
        }
      }
    }
  });

  it("ведёт ссылки на существующие адреса, а не в пустоту", () => {
    for (const page of Object.values(contentPages)) {
      for (const { links } of linkedTexts(page.blocks)) {
        for (const link of links) {
          expect(link.href, `${page.slug}: ${link.href}`).toMatch(
            /^(\/|mailto:|tel:|https:\/\/)/,
          );
        }
      }
    }
  });

  it("не заводит заголовков первого уровня: H1 — это название страницы", () => {
    for (const page of Object.values(contentPages)) {
      const levels = page.blocks
        .filter((block) => block.type === "heading")
        .map((block) => block.level);

      expect(
        levels.every((level) => level === 2 || level === 3),
        page.slug,
      ).toBe(true);
    }
  });
});

it("показывает условия курьерской доставки по согласованному тарифу", () => {
  const text = JSON.stringify(contentPage("delivery")).replace(/\s/g, " ");
  expect(text).toContain("15 000 ₽");
  expect(text).toContain("350 ₽");
  expect(text).not.toContain("20 000 ₽");
});
