import type { Metadata } from "next";
import { WordReveal } from "@/components/text/reveals";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/sections/SectionHead";
import { Accordion } from "@/components/accordion/Accordion";
import { StickyStack } from "@/components/sections/StickyStack";
import { KineticWheel } from "@/components/wheel/KineticWheel";
import { services, processSteps, engagement, faqs } from "@/data/site";

export const metadata: Metadata = { title: "Services — LATINA DEV" };

export default function ServicesPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Intro */}
      <section className="px-5 pb-16 pt-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Services) What we do</p>
          <WordReveal
            as="h1"
            className="max-w-[1100px] text-[clamp(40px,6.4vw,104px)] font-semibold leading-[0.95] tracking-[-0.05em]"
          >
            Six disciplines. One stubborn studio.
          </WordReveal>
        </div>
      </section>

      {/* Wheel */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto w-full max-w-[1440px]">
          <KineticWheel items={services} stickyTop={110} />
        </div>
      </section>

      {/* In detail — accordion */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(01) In detail" />
          <h2 className="m-0 text-[clamp(32px,4.4vw,56px)] font-medium tracking-[-0.04em]">
            What’s in the box
          </h2>
          <Accordion
            defaultOpen={0}
            rows={services.map((s) => ({
              title: s.title,
              body: s.detail,
              meta: s.tags.join(" · "),
            }))}
          />
        </div>
      </section>

      {/* Process — sticky stack */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(02) Process" />
          <h2 className="m-0 text-[clamp(32px,4.4vw,56px)] font-medium tracking-[-0.04em]">
            Four steps, no surprises
          </h2>
          <StickyStack steps={processSteps} />
        </div>
      </section>

      {/* Engagement */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(03) Engagement" />
          <h2 className="m-0 text-[clamp(32px,4.4vw,56px)] font-medium tracking-[-0.04em]">
            Ways to work with us
          </h2>
          <div className="grid grid-cols-1 gap-4 tablet:grid-cols-3">
            {engagement.map((e) => (
              <div
                key={e.title}
                className="flex flex-col gap-4 rounded-[4px] border border-border p-6"
              >
                <div className="flex items-baseline justify-between">
                  <span className="mono-label text-muted">{e.duration}</span>
                </div>
                <h3 className="m-0 text-[28px] font-medium tracking-[-0.03em]">
                  {e.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.5] text-muted">{e.body}</p>
                <ul className="m-0 flex list-none flex-col gap-2 p-0">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex items-baseline gap-2 text-[15px]">
                      <span className="text-accent">✳</span> {b}
                    </li>
                  ))}
                </ul>
                <span className="mono-label mt-auto border-t border-border pt-4">
                  {e.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-20 tablet:px-6 desktop:px-8 desktop:pb-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-14">
          <SectionHead label="(04) FAQ" />
          <h2 className="m-0 text-[clamp(32px,4.4vw,56px)] font-medium tracking-[-0.04em]">
            Questions we get a lot
          </h2>
          <Accordion rows={faqs.map((f) => ({ title: f.q, body: f.a }))} />
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8">
          <p className="mono-label text-muted">(Next)</p>
          <h2 className="m-0 max-w-[900px] text-[clamp(36px,5.5vw,88px)] font-semibold leading-[0.95] tracking-[-0.05em] [text-wrap:balance]">
            Not sure what you need? That’s what the first call is for.
          </h2>
          <Button href="/contact" label="Book an intro call" />
        </div>
      </section>
    </main>
  );
}
