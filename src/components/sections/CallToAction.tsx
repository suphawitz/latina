"use client";

import { Button } from "@/components/ui/Button";
import { ScrambleText } from "@/components/scramble/ScrambleText";
import { CharReveal } from "@/components/text/reveals";

/**
 * Closing CTA (spec §Call to Action): per-char blur/rotate reveal heading,
 * project button + scramble email, generous 160/180 padding.
 */
export function CallToAction() {
  return (
    <section data-section="cta" className="px-5 pb-20 pt-24 tablet:px-6 tablet:pb-[140px] tablet:pt-[120px] desktop:px-8 desktop:pb-[180px] desktop:pt-[160px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
        <p className="mono-label text-muted">(06) Next</p>
        <CharReveal
          as="h1"
          className="max-w-[900px] text-[clamp(56px,10.5vw,168px)] font-semibold leading-[0.95] tracking-[-0.05em] [text-wrap:balance]"
        >
          Let&rsquo;s make the internet weirder.
        </CharReveal>
        <div className="flex flex-wrap items-center gap-6">
          <Button href="/contact" label="Start a project" />
          <ScrambleText
            text="hello@latina-dev.studio"
            link="mailto:hello@latina-dev.studio"
            trigger="hover"
            className="text-[clamp(26px,2.6vw,48px)] font-medium tracking-[-0.04em]"
          />
        </div>
      </div>
    </section>
  );
}
