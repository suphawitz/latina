import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStory, nextProject, projects } from "@/data/projects";
import { pad2 } from "@/lib/format";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project ? `${project.title} — LATINA DEV` : "Work — LATINA DEV" };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const next = nextProject(slug);
  const meta: [string, string][] = [
    ["Client", project.client],
    ["Year", project.year],
    ["Role", project.role.join(", ")],
    ["Services", project.services.join(", ")],
  ];

  return (
    <main className="flex flex-1 flex-col">
      {/* Case intro */}
      <section className="px-5 pb-16 pt-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:pb-[140px] desktop:pt-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Case Study)</p>
          <div className="flex items-baseline gap-4">
            <span className="mono-label text-accent">{project.category}</span>
            <h1 className="m-0 text-[clamp(44px,7vw,112px)] font-semibold leading-[0.95] tracking-[-0.05em]">
              {project.title}
            </h1>
          </div>
          <p className="max-w-[720px] text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.3] tracking-[-0.02em] text-muted">
            {project.blurb}
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 tablet:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k} className="flex flex-col gap-2 border-t border-border pt-3">
                <dt className="mono-label text-muted">{k}</dt>
                <dd className="m-0 text-[15px] leading-[1.4] tracking-[-0.01em]">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Cover */}
      <section className="px-5 tablet:px-6 desktop:px-8">
        <div className="mx-auto w-full max-w-[1440px]">
          <div
            data-testid="case-cover"
            className="relative w-full overflow-hidden rounded-[4px]"
            style={{ height: "min(72vh, 640px)" }}
          >
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(max-width: 810px) 100vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="px-5 py-20 tablet:px-6 desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 desktop:flex-row desktop:gap-8">
          <div className="flex flex-col gap-3 desktop:w-[280px] desktop:shrink-0">
            <p className="mono-label text-muted">(01) Overview</p>
            <p className="mono-label text-muted">Scroll to read ↓</p>
          </div>
          <div className="flex flex-1 flex-col gap-12">
            {caseStory.map((s, i) => (
              <div key={s.heading} className="flex flex-col gap-4">
                <h2 className="m-0 text-[26px] font-medium tracking-[-0.03em]">
                  {s.heading}
                </h2>
                {s.paragraphs.map((para) => (
                  <p key={i} className="m-0 max-w-[760px] text-[18px] leading-[1.55] text-muted">
                    {i === 0 ? (
                      <>
                        <strong className="font-medium text-text">
                          {project.client}{" "}
                        </strong>
                        {para}
                      </>
                    ) : i === 2 ? (
                      <>
                        <strong className="font-medium text-text">
                          {project.services.join(", ")}.{" "}
                        </strong>
                        {para}
                      </>
                    ) : (
                      para
                    )}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-4 tablet:grid-cols-2">
          {project.gallery.map((src, i) => (
            <div
              key={src}
              data-testid="case-gallery-img"
              className="relative w-full overflow-hidden rounded-[4px]"
              style={{ height: 420 }}
            >
              <Image
                src={src}
                alt={`${project.title} — view ${pad2(i + 1)}`}
                fill
                sizes="(max-width: 810px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Results */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12">
          <p className="mono-label text-muted">(02) Results</p>
          <div className="grid grid-cols-1 gap-6 tablet:grid-cols-2">
            {project.results.map((r) => (
              <div key={r.label} className="flex flex-col gap-2 border-t border-border pt-4">
                <span className="text-[clamp(56px,7vw,96px)] font-medium leading-none tracking-[-0.05em]">
                  {r.value}
                </span>
                <span className="text-[16px] text-muted">{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="mono-label text-muted">(Next project)</p>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-4 flex items-baseline gap-4 no-underline"
          >
            <span className="text-[clamp(40px,6vw,96px)] font-semibold leading-none tracking-[-0.05em] text-text transition-colors group-hover:text-accent">
              {next.title}
            </span>
            <span className="text-[clamp(40px,6vw,96px)] font-semibold leading-none tracking-[-0.05em] text-accent transition-transform group-hover:translate-x-2">
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
