"use client";

import { pad2 } from "@/lib/format";

export type StackStep = {
  step: string;
  when: string;
  title: string;
  body: string;
};

/**
 * Sticky stack (spec §/services Process): step cards stick at staggered
 * tops (110px + i*24), alternating surface/inverted backgrounds, z-stacked.
 */
export function StickyStack({ steps }: { steps: StackStep[] }) {
  return (
    <div className="flex w-full flex-col gap-6">
      {steps.map((s, i) => (
        <div
          key={s.step}
          data-testid="stack-card"
          className={
            i % 2 === 0
              ? "rounded-[6px] bg-surface p-6 tablet:p-10"
              : "rounded-[6px] bg-text p-6 text-bg tablet:p-10"
          }
          style={{
            position: "sticky",
            top: 110 + i * 24,
            zIndex: i + 1,
          }}
        >
          <div className="flex items-baseline justify-between gap-4">
            <span
              className={
                i % 2 === 0
                  ? "mono-label text-muted"
                  : "mono-label opacity-70"
              }
            >
              Step {s.step}
            </span>
            <span
              className={
                i % 2 === 0
                  ? "mono-label text-muted"
                  : "mono-label opacity-70"
              }
            >
              {s.when}
            </span>
          </div>
          <h3 className="m-0 mt-6 text-[clamp(28px,3.4vw,44px)] font-medium tracking-[-0.035em]">
            {s.title}
          </h3>
          <p
            className={
              i % 2 === 0
                ? "m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] text-muted"
                : "m-0 mt-3 max-w-[560px] text-[16px] leading-[1.5] opacity-80"
            }
          >
            {s.body}
          </p>
          <span className="mono-label mt-6 block opacity-50">
            ({pad2(i + 1)}/0{steps.length})
          </span>
        </div>
      ))}
    </div>
  );
}
