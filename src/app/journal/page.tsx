import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { WordReveal } from "@/components/text/reveals";
import { articles } from "@/data/articles";
import { JournalCard } from "@/components/journal/JournalCard";

export const metadata: Metadata = { title: "Journal — LATINA DEV" };

export default function JournalPage() {
  const [featured, ...rest] = articles;

  return (
    <main className="flex flex-1 flex-col">
      {/* Intro */}
      <section className="px-5 pb-16 pt-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Journal) Notes from the studio</p>
          <WordReveal
            as="h1"
            className="max-w-[1100px] text-[clamp(40px,6.4vw,104px)] font-semibold leading-[0.95] tracking-[-0.05em]"
          >
            Things we think about between projects.
          </WordReveal>
        </div>
      </section>

      {/* Featured */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <Link
            href={`/journal/${featured.slug}`}
            data-testid="featured-card"
            data-cursor="View"
            className="group grid grid-cols-1 gap-8 no-underline desktop:grid-cols-2 desktop:items-center"
          >
            <div className="relative overflow-hidden rounded-[4px] bg-surface" style={{ height: 420 }}>
              <div className="absolute inset-0 scale-100 transition-transform duration-500 ease-out group-hover:scale-[1.06]">
                <Image
                  src={featured.cover}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 810px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline gap-4">
                <span className="mono-label text-accent">{featured.category}</span>
                <span className="mono-label text-muted">{featured.date}</span>
              </div>
              <h2 className="m-0 text-[clamp(28px,3.4vw,48px)] font-medium leading-[1.1] tracking-[-0.035em]">
                {featured.title}
              </h2>
              <p className="m-0 max-w-[560px] text-[16px] leading-[1.5] text-muted">
                {featured.excerpt}
              </p>
              <span className="mono-label mt-2 text-text">Read article ↗</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Archive */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
          <h2 className="mono-label m-0 text-muted">(01) Archive</h2>
          <div className="flex flex-col">
            {rest.map((a) => (
              <Link
                key={a.slug}
                href={`/journal/${a.slug}`}
                data-testid="archive-row"
                className="group flex items-baseline justify-between gap-4 border-t border-border py-6 no-underline transition-colors last:border-b hover:bg-[color-mix(in_srgb,currentColor_4%,transparent)]"
              >
                <div className="flex items-baseline gap-6">
                  <span className="mono-label text-muted">{a.date}</span>
                  <span className="text-[clamp(20px,2.4vw,32px)] font-medium tracking-[-0.03em] text-text transition-colors group-hover:text-accent">
                    {a.title}
                  </span>
                </div>
                <span className="mono-label text-muted">{a.category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
