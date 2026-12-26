import type { BlogPost } from "@/shared/api/types";
import { Container } from "@/shared/ui/container";
import { SectionHeading } from "@/shared/ui/section-heading";

import { BlogCard } from "./blog-card";

export function Blog({
  posts,
  channelUrl,
}: {
  posts: BlogPost[];
  channelUrl: string;
}) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="blog-heading" className="py-12 lg:py-16">
      <Container>
        <div className="rounded-card bg-surface p-5 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SectionHeading id="blog-heading">Блог</SectionHeading>

            <a
              href={channelUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-brand-900 transition-colors hover:border-brand-500 hover:text-brand-500"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-5">
                <path
                  d="M21.5 3.5L2.5 10.2c-.8.3-.8 1.4 0 1.7l4.8 1.6 1.8 5.4c.3.8 1.3.9 1.8.3l2.5-2.9 4.9 3.6c.6.4 1.4.1 1.6-.6l3-14.2c.2-.8-.6-1.5-1.4-1.2Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M7.3 13.5L18.5 6l-8.6 8.4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              Подписаться
            </a>
          </div>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id} className="min-w-0">
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
