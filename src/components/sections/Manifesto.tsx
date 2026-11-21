"use client";

import { SectionHead } from "@/components/sections/SectionHead";
import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/text/reveals";

export function Manifesto() {
  return (
    <section data-section="manifesto" className="px-5 py-20 tablet:px-6 tablet:py-[104px] desktop:px-8 desktop:py-[140px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 desktop:flex-row desktop:gap-8">
        <div className="flex flex-col gap-3 desktop:w-[280px] desktop:shrink-0">
          <p className="mono-label text-muted">(00) Manifesto</p>
          <p className="mono-label text-muted">Est. 2014 — Berlin</p>
        </div>
        <div className="flex flex-1 flex-col gap-10">
          <WordReveal
            as="h2"
            className="max-w-[900px] text-[clamp(26px,3.4vw,44px)] font-medium leading-[1.15] tracking-[-0.03em]"
          >
            We&rsquo;re a small, stubborn studio for brands that would rather
            be remembered than liked.{" "}
            <span
              data-testid="manifesto-muted"
              className="text-muted"
            >
              Identities, websites and motion for the weird, wonderful
              internet.
            </span>
          </WordReveal>
          <div className="flex flex-wrap gap-3">
            <Button href="/studio" label="About the studio" />
            <Button href="/services" label="Our services" />
          </div>
        </div>
      </div>
    </section>
  );
}
