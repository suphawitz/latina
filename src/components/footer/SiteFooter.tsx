"use client";

import Link from "next/link";
import { ScrambleText } from "@/components/scramble/ScrambleText";
import { NAV_LINKS } from "@/components/header/SiteHeader";

const SOCIALS = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Are.na", href: "#" },
  { label: "Read.cv", href: "#" },
];

/**
 * Inverted footer panel — bg uses the text token (dark in light mode,
 * light in dark mode) with the giant wordmark stretched full-width.
 */
export function SiteFooter() {
  return (
    <footer className="bg-text px-5 pb-6 pt-16 text-bg tablet:px-6 desktop:px-8 desktop:pt-[72px]">
      {/* Top row */}
      <div className="flex flex-col gap-8 border-b border-[color-mix(in_srgb,currentColor_18%,transparent)] pb-12 tablet:flex-row tablet:items-end tablet:justify-between">
        <div className="max-w-md">
          <p className="mono-label mb-3 text-(--footer-muted) opacity-60">
            (Got a weird idea?)
          </p>
          <h2 className="text-[clamp(28px,4vw,56px)] font-medium leading-[1.05] tracking-[-0.04em]">
            Got a weird idea? Good. Tell us everything.
          </h2>
        </div>
        <ScrambleText
          text="hello@latina-dev.studio"
          link="mailto:hello@latina-dev.studio"
          trigger="hover"
          className="text-[22px] font-medium tracking-[-0.04em] tablet:text-[28px]"
        />
      </div>

      {/* Columns */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 tablet:grid-cols-4">
        <div>
          <p className="mono-label mb-4 opacity-60">(Studio)</p>
          <address className="text-[15px] not-italic leading-[1.5] tracking-[-0.01em]">
            Torstraße 109
            <br />
            10119 Berlin, Germany
            <br />
            <a href="tel:+493012345678" className="hover:opacity-70">
              +49 30 1234 5678
            </a>
          </address>
        </div>
        <div>
          <p className="mono-label mb-4 opacity-60">(Sitemap)</p>
          <ul className="flex flex-col gap-2 text-[15px] tracking-[-0.01em]">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:opacity-70">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono-label mb-4 opacity-60">(Social)</p>
          <ul className="flex flex-col gap-2 text-[15px] tracking-[-0.01em]">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:opacity-70">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mono-label mb-4 opacity-60">(Newsletter)</p>
          <p className="text-[15px] leading-[1.5] tracking-[-0.01em]">
            One email a month. Things we made, broke and liked.
          </p>
          <button
            type="button"
            className="mono-label mt-4 flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,currentColor_24%,transparent)] px-4 py-2.5 transition-colors hover:bg-[color-mix(in_srgb,currentColor_10%,transparent)]"
          >
            Subscribe
            <span aria-hidden>↗</span>
          </button>
        </div>
      </div>

      {/* Giant wordmark — SVG text stretched to 100% width */}
      <svg
        viewBox="0 0 1100 160"
        className="block w-full"
        role="img"
        aria-label="LATINA DEV"
      >
        <text
          x="0"
          y="128"
          textLength="1100"
          lengthAdjust="spacingAndGlyphs"
          className="fill-current font-semibold"
          style={{
            fontFamily: "var(--font-geist-sans), Geist, sans-serif",
            fontSize: "150px",
            letterSpacing: "-0.06em",
          }}
        >
          LATINA DEV
        </text>
      </svg>

      {/* Bottom bar */}
      <div className="mt-6 flex flex-col gap-3 border-t border-[color-mix(in_srgb,currentColor_18%,transparent)] pt-6 tablet:flex-row tablet:items-baseline tablet:justify-between">
        <span className="mono-label opacity-80">
          © 2026 LATINA DEV. All rights reserved.
        </span>
        <span className="mono-label opacity-60">
          Based on the Internet Dept template (Noel Dario Andres) — rebuilt as
          latina-dev
        </span>
        <span className="mono-label opacity-80">Berlin — Worldwide</span>
      </div>
    </footer>
  );
}
