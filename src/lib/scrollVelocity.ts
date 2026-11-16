"use client";

import { gsap } from "@/lib/gsap";
import { SpringValue } from "@/lib/spring";

let singleton: SpringValue | null = null;

/** Raw px/s velocity between two scroll positions. */
export function computeVelocity(prevY: number, y: number, dt: number): number {
  return (y - prevY) / Math.max(dt, 1e-4);
}

/**
 * Scroll-velocity spring — the framer-motion useVelocity replacement.
 * Singleton: samples window.scrollY every ticker frame and feeds the raw
 * px/s velocity into a (stiffness 400, damping 50) spring, matching the
 * source's marquee smoothing.
 */
export function scrollVelocity(): SpringValue {
  if (singleton) return singleton;
  singleton = new SpringValue(0, { stiffness: 400, damping: 50 });
  if (typeof window === "undefined") return singleton;

  let prevY = window.scrollY;
  let prevT = performance.now();
  gsap.ticker.add(() => {
    if (!singleton) return;
    const y = window.scrollY;
    const t = performance.now();
    const dt = (t - prevT) / 1000;
    const raw = computeVelocity(prevY, y, dt);
    singleton.set(raw);
    prevY = y;
    prevT = t;
  });

  return singleton;
}
