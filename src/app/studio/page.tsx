import Image from "next/image";
import type { Metadata } from "next";
import { WordReveal } from "@/components/text/reveals";
import { Button } from "@/components/ui/Button";
import { studioIntro, values, team } from "@/data/site";
import { pad2 } from "@/lib/format";

export const metadata: Metadata = { title: "Studio — LATINA DEV" };

function Lanyard({
  name,
  role,
  id,
  index,
}: {
  name: string;
  role: string;
  id: string;
  index: number;
}) {
  const strip = Array.from({ length: 10 }, (_, i) => "LATINA DEV ✳ ").join("");
  return (
    <div
      data-testid="lanyard"
      className="flex flex-col overflow-hidden rounded-[6px] border border-border bg-surface transition-transform duration-300 ease-out hover:-rotate-1 hover:scale-[1.02]"
    >
      {/* punched hole */}
      <div className="flex justify-center pt-4">
        <span className="block h-4 w-4 rounded-full border border-border bg-bg" />
      </div>
      {/* marquee strip */}
      <div className="mt-3 overflow-hidden border-y border-border py-2">
        <div
          data-testid="lanyard-strip"
          className="lanyard-marquee whitespace-nowrap"
        >
          <span className="mono-label text-muted">{strip}</span>
          <span className="mono-label text-muted">{strip}</span>
        </div>
      </div>
      {/* badge body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between">
          <span className="mono-label text-muted">Studio Pass 2026</span>
          <span className="mono-label text-accent">Pass</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[26px] font-medium tracking-[-0.03em]">{name}</span>
          <span className="text-[15px] text-muted">{role}</span>
        </div>
        <div className="mt-auto flex items-baseline justify-between">
          <span className="mono-label text-muted">{id}</span>
          <span className="mono-label text-muted opacity-60">ID©</span>
        </div>
        <span className="mono-label border-t border-border pt-3 text-muted opacity-70">
          If found, please return to the internet.
        </span>
      </div>
      <span className="mono-label sr-only">({pad2(index + 1)})</span>
    </div>
  );
}

export default function StudioPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Intro */}
      <section className="px-5 pb-16 pt-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Studio) About us</p>
          <WordReveal
            as="h1"
            className="max-w-[1100px] text-[clamp(40px,6.4vw,104px)] font-semibold leading-[0.95] tracking-[-0.05em]"
          >
            {studioIntro.heading}
          </WordReveal>
          <p className="mono-label text-muted">Est. 2014 — Berlin</p>
          <p className="max-w-[680px] text-[18px] leading-[1.55] text-muted">
            {studioIntro.body}
          </p>
        </div>
      </section>

      {/* Studio image */}
      <section className="px-5 tablet:px-6 desktop:px-8">
        <div
          data-testid="studio-image"
          className="mx-auto w-full max-w-[1440px] overflow-hidden rounded-[4px]"
        >
          <div className="relative h-[min(64vh,560px)] w-full">
            <Image
              src="/images/studio-workspace.jpg"
              alt="Inside the LATINA DEV studio"
              fill
              sizes="(max-width: 810px) 100vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-5 py-20 tablet:px-6 desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <h2 className="m-0 text-[clamp(32px,4.4vw,56px)] font-medium tracking-[-0.04em]">
            What we believe in
          </h2>
          {values.map((v, i) => (
            <div
              key={v.title}
              className="flex flex-col gap-4 border-t border-border pb-2 pt-5 tablet:flex-row tablet:gap-16"
            >
              <span className="mono-label text-muted desktop:w-[280px] desktop:shrink-0">
                ({pad2(i + 1)}) Values
              </span>
              <div className="flex flex-1 flex-col gap-3">
                <h3 className="m-0 text-[26px] font-medium tracking-[-0.03em]">
                  {v.title}
                </h3>
                <p className="m-0 max-w-[680px] text-[16px] leading-[1.5] text-muted">
                  {v.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team lanyards */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <h2 className="m-0 text-[clamp(32px,4.4vw,56px)] font-medium tracking-[-0.04em]">
            Grab pass. Throw it around.
          </h2>
          <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
            {team.map((m, i) => (
              <Lanyard key={m.id} name={m.name} role={m.role} id={m.id} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Next)</p>
          <h2 className="m-0 text-[clamp(36px,5.5vw,88px)] font-semibold leading-[0.95] tracking-[-0.05em] [text-wrap:balance]">
            Sound like your kind of studio?
          </h2>
          <Button href="/contact" label="Say hello" />
        </div>
      </section>
    </main>
  );
}
