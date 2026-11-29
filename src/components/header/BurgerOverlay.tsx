"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NAV_LINKS } from "@/components/header/SiteHeader";
import { BurgerIcon } from "@/components/header/BurgerIcon";
import { gsap } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";

const EASE = "menu";

/**
 * Fullscreen burger menu — clip-path reveal from the top, per-link rise
 * (yPercent 110→0, stagger .07), divider lines scaleX in. Portals to body;
 * Esc/link click closes; body scroll locked while open.
 */
export function BurgerOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => setMounted(true), []);

  // mount immediately on open; play exit animation before unmounting on close
  useEffect(() => {
    if (open) {
      setShouldRender(true);
      return;
    }
    const el = rootRef.current;
    if (!el || !mounted) {
      setShouldRender(false);
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => setShouldRender(false),
    });
    tl.to(el.querySelectorAll(".bm-link"), {
      yPercent: 110,
      duration: 0.35,
      ease: EASE,
    }).to(
      el,
      {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.55,
        ease: EASE,
        delay: 0.2,
      },
      0,
    );
    return () => {
      tl.kill();
    };
  }, [open, mounted]);

  // scroll lock — pause Lenis too, body overflow is only the fallback
  useEffect(() => {
    const lenis = getLenis();
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open]);

  // Escape closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // open/close animation
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !open || !mounted) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.55,
          ease: EASE,
        },
      );
      gsap.fromTo(
        el.querySelectorAll(".bm-link"),
        { yPercent: 110 },
        { yPercent: 0, duration: 0.8, ease: EASE, stagger: 0.07, delay: 0.07 },
      );
      gsap.fromTo(
        el.querySelectorAll(".bm-divider"),
        { scaleX: 0, transformOrigin: "0% 50%" },
        { scaleX: 1, opacity: 0.2, duration: 0.7, ease: EASE, stagger: 0.05 },
      );
    }, el);
    return () => ctx.revert();
  }, [open, mounted]);

  if (!mounted || !shouldRender) return null;

  return createPortal(
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-5 pb-8 pt-3 desktop:px-8"
    >
      <div>
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="text-[15px] font-semibold tracking-[-0.01em] text-text"
          >
            LATINA DEV©
          </Link>
          <BurgerIcon open onToggle={onClose} />
        </div>
        <nav aria-label="Menu" className="mt-10 flex flex-col">
          {NAV_LINKS.map((l, i) => (
            <div key={l.href}>
              <span className="bm-divider block h-px w-full bg-text opacity-20" />
              <Link
                href={l.href}
                onClick={onClose}
                className="bm-link block overflow-hidden py-3.5"
              >
                <span className="flex items-baseline justify-between text-text">
                  <span className="text-[34px] font-medium tracking-[-0.03em]">
                    {l.label}
                  </span>
                  <span className="mono-label opacity-50">
                    ({`0${i + 1}`})
                  </span>
                </span>
              </Link>
            </div>
          ))}
          <span className="bm-divider block h-px w-full bg-text opacity-20" />
        </nav>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <span className="mono-label text-muted">Berlin — Worldwide</span>
        <a
          href="mailto:hello@latina-dev.studio"
          className="mono-label text-text"
        >
          hello@latina-dev.studio
        </a>
      </div>
    </div>,
    document.body,
  );
}
