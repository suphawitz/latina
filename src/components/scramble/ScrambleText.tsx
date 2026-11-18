"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

export const SCRAMBLE_GLYPHS =
  "#%&*+=/<>?ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/**
 * Pure decode fn: characters before `progress * len` are resolved
 * (left-to-right), the rest are random glyphs; spaces always stay spaces.
 */
export function scrambleAt(
  text: string,
  progress: number,
  glyphs: string = SCRAMBLE_GLYPHS,
): string {
  const resolved = Math.floor(Math.max(0, Math.min(1, progress)) * text.length);
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (i < resolved || ch === " ") out += ch;
    else out += glyphs[Math.floor(Math.random() * glyphs.length)];
  }
  return out;
}

type Trigger = "appear" | "hover" | "both";

/**
 * Text scramble (spec §ScrambleText): progressive left-to-right decode over
 * `duration` seconds; trigger on appear (in-view once) and/or hover; hover
 * color flips to accent; tabular-nums; optional mailto/link.
 */
export function ScrambleText({
  text,
  glyphs = SCRAMBLE_GLYPHS,
  duration = 0.9,
  trigger = "both",
  link,
  className,
  reduced: reducedProp,
  ...rest
}: {
  text: string;
  glyphs?: string;
  duration?: number;
  trigger?: Trigger;
  link?: string;
  className?: string;
  reduced?: boolean;
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement | null>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const tickerFn = useRef<(() => void) | null>(null);
  const startRef = useRef(0);
  const reducedHook = useReducedMotion();
  const reduced = reducedProp ?? reducedHook;

  const stop = useCallback(() => {
    if (tickerFn.current) {
      gsap.ticker.remove(tickerFn.current);
      tickerFn.current = null;
    }
  }, []);

  const decode = useCallback(() => {
    if (reduced) {
      if (spanRef.current) spanRef.current.textContent = text;
      return;
    }
    stop();
    startRef.current = performance.now();
    // first frame lands synchronously — hover feedback must be instant
    if (spanRef.current) spanRef.current.textContent = scrambleAt(text, 0, glyphs);
    const fn = () => {
      const elapsed = (performance.now() - startRef.current) / 1000;
      const progress = elapsed / duration;
      if (spanRef.current) {
        spanRef.current.textContent = scrambleAt(text, progress, glyphs);
      }
      if (progress >= 1) {
        stop();
        if (spanRef.current) spanRef.current.textContent = text;
      }
    };
    tickerFn.current = fn;
    gsap.ticker.add(fn);
  }, [reduced, text, glyphs, duration, stop]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) {
      if (spanRef.current) spanRef.current.textContent = text;
      return;
    }
    // set initial scrambled state
    if (spanRef.current) spanRef.current.textContent = scrambleAt(text, 0, glyphs);
    if (trigger === "appear" || trigger === "both") {
      const st = gsap.context(() => {
        // invisible trigger tween fires decode once in view
        gsap.to(el, {
          opacity: 1,
          duration: 0.01,
          scrollTrigger: { trigger: el, start: "top 70%", once: true, onEnter: decode },
        });
      }, el);
      return () => {
        st.revert();
        stop();
      };
    }
    return () => stop();
  }, [decode, reduced, text, glyphs, trigger, stop]);

  const onMouseEnter = () => {
    if (trigger === "hover" || trigger === "both") decode();
  };

  const content = (
    <span
      ref={spanRef as React.RefObject<HTMLSpanElement>}
      data-testid="scramble-span"
      aria-hidden="true"
      style={{ whiteSpace: "pre" }}
    >
      {text}
    </span>
  );

  const Tag = link ? "a" : "p";
  const linkProps = link
    ? { href: link, ...(link.startsWith("mailto:") ? {} : {}) }
    : {};

  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement>}
      onMouseEnter={onMouseEnter}
      className={`transition-colors duration-200 [font-variant-numeric:tabular-nums] w-max max-w-full hover:text-accent ${className ?? ""}`}
      aria-label={text}
      {...linkProps}
      {...rest}
    >
      {content}
    </Tag>
  );
}
