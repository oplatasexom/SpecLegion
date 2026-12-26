import Image from "next/image";

import type { BlogPost } from "@/shared/api/types";

function formatPublished(iso: string): { time: string; date: string } {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
    date: `${pad(d.getDate())}:${pad(d.getMonth() + 1)}:${d.getFullYear()}`,
  };
}

export function BlogCard({ post }: { post: BlogPost }) {
  const { time, date } = formatPublished(post.publishedAt);

  return (
    <article className="group relative h-[420px] overflow-hidden rounded-card transition-transform duration-300 hover:z-10 hover:scale-[1.03]">
      <Image
        src={post.image}
        alt=""
        fill
        sizes="(max-width: 768px) 90vw, 33vw"
        className="object-cover"
      />

      <div className="absolute inset-x-0 top-[46%] bottom-0 flex flex-col bg-surface p-4 transition-all duration-300 group-hover:top-0 group-hover:bg-brand-900/80 group-hover:backdrop-blur-[2px]">
        <div className="flex flex-col gap-1">
          <p className="text-xs text-ink-muted transition-colors group-hover:text-white/70">
            {post.category}
          </p>
          <p className="flex gap-3 text-xs text-ink-muted transition-colors group-hover:text-white/70">
            <time dateTime={post.publishedAt}>{time}</time>
            <span>{date}</span>
          </p>
        </div>

        <h3 className="mt-3 text-base font-semibold text-brand-900 transition-colors group-hover:text-white">
          <a
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="outline-none after:absolute after:inset-0 after:content-['']"
          >
            {post.title}
          </a>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm text-ink-muted transition-colors group-hover:line-clamp-none group-hover:text-white/80">
          {post.excerpt}
        </p>

        <span className="mt-auto text-sm font-medium text-brand-500 transition-colors group-hover:text-white">
          Подробнее
        </span>
      </div>
    </article>
  );
}
