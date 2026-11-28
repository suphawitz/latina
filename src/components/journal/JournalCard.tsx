"use client";

import Image from "next/image";
import Link from "next/link";

export type JournalArticleMeta = {
  slug: string;
  category: string;
  date: string;
  title: string;
  cover: string;
};

/**
 * Journal card (spec §Journal): clipped 300px cover, hover scale 1.06
 * (0.3s), accent category + mono date + title.
 */
export function JournalCard({ article }: { article: JournalArticleMeta }) {
  return (
    <Link
      href={`/journal/${article.slug}`}
      className="group flex flex-col gap-4 no-underline"
    >
      <div className="relative h-[300px] w-full overflow-hidden rounded-[4px] bg-surface">
        <div
          data-testid="journal-cover"
          className="absolute inset-0 scale-100 transition-transform duration-300 ease-out will-change-transform group-hover:scale-[1.06]"
        >
          <Image
            src={article.cover}
            alt=""
            fill
            sizes="(max-width: 810px) 100vw, 33vw"
            draggable={false}
            className="object-cover"
          />
        </div>
      </div>
      <div className="flex items-baseline justify-between">
        <span
          data-testid="journal-category"
          className="mono-label text-accent"
        >
          {article.category}
        </span>
        <span className="mono-label text-muted">{article.date}</span>
      </div>
      <h3 className="m-0 text-[22px] font-medium leading-tight tracking-[-0.02em] text-text">
        {article.title}
      </h3>
    </Link>
  );
}
