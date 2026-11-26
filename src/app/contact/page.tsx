import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ScrambleText } from "@/components/scramble/ScrambleText";
import { WordReveal } from "@/components/text/reveals";

export const metadata: Metadata = { title: "Contact — LATINA DEV" };

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Intro */}
      <section className="px-5 pb-12 pt-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:py-[140px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6">
          <p className="mono-label text-muted">(Contact) Say hello</p>
          <WordReveal
            as="h1"
            className="text-[clamp(40px,6.4vw,104px)] font-semibold leading-[0.95] tracking-[-0.05em]"
          >
            Tell us what you’re making.
          </WordReveal>
          <ScrambleText
            text="hello@latina-dev.studio"
            link="mailto:hello@latina-dev.studio"
            trigger="hover"
            className="w-max text-[clamp(26px,3vw,48px)] font-medium tracking-[-0.04em]"
          />
        </div>
      </section>

      {/* Form + info */}
      <section className="px-5 pb-24 tablet:px-6 desktop:px-8 desktop:pb-[180px]">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-16 desktop:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <ContactForm />

          <aside className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <p className="mono-label text-muted">(New business)</p>
              <a href="mailto:hello@latina-dev.studio" className="text-[16px] text-text hover:text-accent">
                hello@latina-dev.studio
              </a>
              <a href="tel:+493012345678" className="text-[16px] text-text hover:text-accent">
                +49 30 1234 5678
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <p className="mono-label text-muted">(Studio — Berlin)</p>
              <p className="m-0 text-[16px] leading-[1.5] text-muted">
                Torstraße 109
                <br />
                10119 Berlin, Germany
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="mono-label text-muted">(Press & careers)</p>
              <a href="mailto:press@latina-dev.studio" className="text-[16px] text-text hover:text-accent">
                press@latina-dev.studio
              </a>
              <a href="mailto:jobs@latina-dev.studio" className="text-[16px] text-text hover:text-accent">
                jobs@latina-dev.studio
              </a>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
