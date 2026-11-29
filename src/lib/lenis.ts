"use client";

import type Lenis from "lenis";

/** Module-level singleton so burger/scroll-restoration can drive it. */
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null): void {
  instance = l;
}

export function getLenis(): Lenis | null {
  return instance;
}
