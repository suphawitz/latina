"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { splitWords, splitChars } from "@/lib/split";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

type RevealProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>;

export function WordReveal({
  as: Tag = "p",
  className,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el) return;
    const words = splitWords(el);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.001, filter: "blur(6px)", y: 18 },
        {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          duration: 0.7,
          ease: "back.out(1.2)",
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const TagAny = Tag as ElementType;
  return (
    <TagAny ref={ref} className={className} {...rest}>
      {children}
    </TagAny>
  );
}

export function CharReveal({
  as: Tag = "p",
  className,
  children,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el) return;
    splitWords(el);
    const chars = splitChars(el);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { opacity: 0.001, filter: "blur(10px)", rotate: 8, y: 40 },
        {
          opacity: 1,
          filter: "blur(0px)",
          rotate: 0,
          y: 0,
          duration: 0.8,
          ease: "back.out(1.5)",
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: "top 70%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const TagAny = Tag as ElementType;
  return (
    <TagAny ref={ref} className={className} {...rest}>
      {children}
    </TagAny>
  );
}
