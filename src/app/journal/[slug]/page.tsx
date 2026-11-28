import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, nextArticle } from "@/data/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return {
    title: article ? `${article.title} — LATINA DEV Journal` : "Journal — LATINA DEV",
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const next = nextArticle(slug);

  return (
    <main className="flex flex-1 flex-col">
      {/* Article intro */}
      <section className="px-5 pb-12 pt-16 tablet:px-6 tablet:pt-[104px] desktop:px-8 desktop:pb-[104px] desktop:pt-[140px]">
        <div className="mx-auto flex w-full max-w-[840px] flex-col gap-6">
          <Link
            href="/journal"
            className="mono-label w-max text-muted no-underline hover:text-text"
          >
            ← Journal
          </Link>
          <div className="flex items-baseline gap-4">
            <span className="mono-label text-accent">{article.category}</span>
            <span className="mono-label text-muted">{article.date}</span>
            <span className="mono-label text-muted">{article.readTime}</span>
          </div>
          <h1 className="m-0 text-[clamp(36px,5.4vw,80px)] font-semibold leading-[1] tracking-[-0.05em] [text-wrap:balance]">
            {article.title}
          </h1>
          <p className="m-0 max-w-[680px] text-[clamp(18px,1.8vw,24px)] leading-[1.4] tracking-[-0.02em] text-muted">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Cover */}
      <section className="px-5 tablet:px-6 desktop:px-8">
        <div className="mx-auto w-full max-w-[1440px]">
          <div
            data-testid="article-cover"
            className="relative w-full overflow-hidden rounded-[4px]"
            style={{ height: "min(64vh, 560px)" }}
          >
            <Image
              src={article.cover}
              alt={article.title}
              fill
              sizes="(max-width: 810px) 100vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="px-5 py-20 tablet:px-6 desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[840px] flex-col gap-12">
          {article.sections.map((s) => (
            <div key={s.heading} className="flex flex-col gap-4">
              <h2 className="m-0 text-[26px] font-medium tracking-[-0.03em]">
                {s.heading}
              </h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="m-0 text-[18px] leading-[1.6] text-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-border pt-6">
            <span className="mono-label text-muted">{article.author}</span>
            <Link href="/journal" className="mono-label no-underline text-text hover:text-accent">
              All articles ↗
            </Link>
          </div>
        </div>
      </section>

      {/* Next article */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="mono-label text-muted">(Next article)</p>
          <Link
            href={`/journal/${next.slug}`}
            className="group mt-4 flex items-baseline gap-4 no-underline"
          >
            <span className="text-[clamp(32px,4.6vw,72px)] font-semibold leading-none tracking-[-0.05em] text-text transition-colors group-hover:text-accent">
              {next.title}
            </span>
            <span className="text-[clamp(32px,4.6vw,72px)] font-semibold leading-none text-accent transition-transform group-hover:translate-x-2">
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
