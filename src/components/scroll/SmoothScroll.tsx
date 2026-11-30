"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis, getLenis } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/hooks/useMediaQuery";

/**
 * Buttery smooth scrolling (user request): Lenis drives native scroll,
 * wired into gsap.ticker so ScrollTrigger, springs and Lenis share one
 * loop. Disabled under reduced motion.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || getLenis()) return;

    const lenis = new Lenis({
      lerp: 0.12, // gentle lag ("หน่วง ๆ นิดนึง")
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    });
    setLenis(lenis);
    // debug handle (harmless in prod)
    (window as unknown as Record<string, unknown>).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Lenis caches its scroll limit at init — if fonts/images grow the page
    // afterwards it would freeze at the stale limit. Re-measure whenever the
    // document height changes.
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.documentElement);

    return () => {
      ro.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [reduced]);

  return null;
}
