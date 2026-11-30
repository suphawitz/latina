"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BurgerIcon } from "@/components/header/BurgerIcon";
import { BurgerOverlay } from "@/components/header/BurgerOverlay";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { gsap } from "@/lib/gsap";

export const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/studio" },
  { label: "Services", href: "/services" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

/** Accent dot: mirror loop opacity 1→.25 + rotate 360°, 1.1s, pauses offscreen. */
function StatusDot() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tween = gsap.to(el, {
      opacity: 0.25,
      rotate: 360,
      duration: 1.1,
      ease: "dotLoop",
      repeat: -1,
      yoyo: true,
      repeatDelay: 0,
      scrollTrigger: {
        trigger: el,
        toggleActions: "play pause resume pause",
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <span
      ref={ref}
      data-testid="status-dot"
      className="block h-2 w-2 rounded-full bg-accent"
    />
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lenis animates real scrollTop, so native scroll events fire
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-10 h-[68px] w-full transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "border-b border-border bg-[color-mix(in_srgb,var(--bg)_72%,transparent)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex h-full items-center justify-between px-5 desktop:px-8">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-[-0.01em] text-text"
        >
          LATINA DEV©
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-baseline gap-7 tablet:flex"
        >
          {NAV_LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-baseline gap-1.5 text-[15px] tracking-[-0.01em] text-text transition-colors hover:text-accent"
            >
              {l.label}
              <span className="mono-label opacity-60">({`0${i + 1}`})</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 tablet:flex">
            <StatusDot />
            <span className="mono-label text-text">Booking Q1 2027</span>
          </div>
          <ThemeToggle />
          <div className="tablet:hidden">
            <BurgerIcon open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} />
          </div>
        </div>
      </div>
      <BurgerOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
