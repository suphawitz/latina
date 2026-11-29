"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

/**
 * Page enter animation (template.tsx remounts on every navigation):
 * content rises 24px and fades in over 0.6s (outCubic ≈ source's
 * [.22,1,.36,1]). Static under reduced motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el) return;
    (window as unknown as Record<string, unknown>).__ptLog = ["effect-run reduced=" + reduced];
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 24, filter: "blur(6px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.6,
        ease: "outCubic",
        onUpdate: () => {
          (window as unknown as Record<string, unknown>).__ptLog = [
            ...((window as unknown as Record<string, unknown>).__ptLog as string[] || []),
            "tick " + gsap.getProperty(el, "opacity"),
          ];
        },
      },
    );
    return () => {
      (window as unknown as Record<string, unknown>).__ptLog = [
        ...((window as unknown as Record<string, unknown>).__ptLog as string[] || []),
        "cleanup killed=" + tween.progress(),
      ];
      tween.kill();
    };
  }, [reduced]);

  return (
    <div
      ref={ref}
      data-testid="page-transition"
      style={reduced ? undefined : { opacity: 0, transform: "translateY(24px)" }}
    >
      {children}
    </div>
  );
}
