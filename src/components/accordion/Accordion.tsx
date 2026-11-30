"use client";

import { useState } from "react";
import { pad2 } from "@/lib/format";

export type AccordionRow = { title: string; body: string; meta?: string };

/**
 * Numbered accordion (spec §/services): border-top rows, plus icon rotates
 * 45° when open (0.3s), body height animates (0.45s cubic-bezier .22,1,.36,1).
 */
export function Accordion({
  rows,
  defaultOpen = -1,
}: {
  rows: AccordionRow[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="flex w-full flex-col border-b border-border">
      {rows.map((row, i) => {
        const isOpen = open === i;
        return (
          <div
            key={row.title}
            data-testid="accordion-row"
            data-open={String(isOpen)}
            className="border-t border-border"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 border-none bg-transparent py-5 text-left"
            >
              <span className="flex items-baseline gap-4">
                <span className="mono-label text-muted">({pad2(i + 1)})</span>
                <span
                  className="text-[clamp(22px,2.6vw,32px)] font-medium tracking-[-0.035em] transition-colors"
                  style={{ color: isOpen ? "var(--accent)" : "var(--text)" }}
                >
                  {row.title}
                </span>
              </span>
              <span
                data-testid="accordion-icon"
                aria-hidden="true"
                className="relative block h-4 w-4 shrink-0"
                style={{
                  transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                  transition: "transform 0.3s cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-text" />
                <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-text" />
              </span>
            </button>
            <div
              data-testid="accordion-body"
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="flex flex-col gap-3 overflow-hidden pb-6 pl-0">
                <p className="m-0 max-w-[640px] text-[16px] leading-[1.5] text-muted">
                  {row.body}
                </p>
                {row.meta && <p className="mono-label m-0 text-accent">{row.meta}</p>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
