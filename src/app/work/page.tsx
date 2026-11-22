import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { CoverCard } from "@/components/media/CoverCard";
import { WordReveal } from "@/components/text/reveals";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Work — LATINA DEV" };

export default function WorkPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Intro */}
      <section className="px-5 pb-16 pt-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
          <p className="mono-label text-muted">(Index) Work — 2019 → 2026</p>
          <WordReveal
            as="h1"
            className="max-w-[1000px] text-[clamp(44px,7vw,112px)] font-semibold leading-[0.95] tracking-[-0.05em]"
          >
            Selected work for brave clients.
          </WordReveal>
          <p className="mono-label text-accent">
            Identity · Websites · Motion · Campaigns · Products
          </p>
          <p className="max-w-[560px] text-[16px] leading-[1.5] text-muted">
            Every project starts with a question and ends with a system. Here
            are some of our favourites.
          </p>
        </div>
      </section>

      {/* Project list */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-x-6 gap-y-16 tablet:grid-cols-2">
          {projects.map((p) => (
            <CoverCard
              key={p.slug}
              href={`/work/${p.slug}`}
              title={p.title}
              blurb={p.blurb}
              meta={[p.category, p.year]}
              cover={p.cover}
              testId="project-card"
            />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 pt-10 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Next)</p>
          <h2 className="m-0 max-w-[900px] text-[clamp(36px,5.5vw,88px)] font-semibold leading-[0.95] tracking-[-0.05em] [text-wrap:balance]">
            Your project? Your idea could be the seventh.
          </h2>
          <Button href="/contact" label="Start a project" />
        </div>
      </section>
    </main>
  );
}
