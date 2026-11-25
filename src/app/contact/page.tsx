"use client";

import { useState } from "react";
import type { Metadata } from "next";
import { ScrambleText } from "@/components/scramble/ScrambleText";
import { WordReveal } from "@/components/text/reveals";

export const metadata: Metadata = { title: "Contact — LATINA DEV" };

const BUDGETS = ["€10k – €25k", "€25k – €50k", "€50k – €100k", "€100k +"];

const inputClass =
  "w-full border-b border-border bg-transparent py-3 text-[16px] tracking-[-0.01em] text-text outline-none transition-colors placeholder:text-muted focus:border-accent";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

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
          <form
            className="flex flex-col gap-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid grid-cols-1 gap-8 tablet:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="mono-label text-muted">(Name)</span>
                <input name="name" type="text" placeholder="Your name" className={inputClass} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="mono-label text-muted">(Email)</span>
                <input name="email" type="email" placeholder="you@company.com" className={inputClass} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="mono-label text-muted">(Company)</span>
                <input name="company" type="text" placeholder="Company or project" className={inputClass} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="mono-label text-muted">(Budget)</span>
                <select name="budget" className={`${inputClass} cursor-pointer`} defaultValue="">
                  <option value="" disabled>
                    Select a range
                  </option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="mono-label text-muted">(Project)</span>
              <textarea
                name="project"
                rows={5}
                placeholder="Tell us everything."
                className={`${inputClass} resize-none`}
              />
            </label>
            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="inline-flex h-14 cursor-pointer items-center gap-2 rounded-[4px] border border-text bg-transparent px-7 text-[15px] font-medium tracking-[-0.01em] text-text transition-colors duration-300 hover:bg-text hover:text-bg"
              >
                Send message <span aria-hidden>↗</span>
              </button>
              {submitted && (
                <span data-testid="form-note" className="mono-label text-accent">
                  Demo form — no backend. Email us directly instead.
                </span>
              )}
            </div>
          </form>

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
