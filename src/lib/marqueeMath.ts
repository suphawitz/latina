"use client";

/** Wrap x into [-w, 0) so a strip of width w loops seamlessly (source modulo). */
export function wrapX(x: number, w: number): number {
  const e = -w;
  const r = w;
  return (((x - e) % r) + r) % r + e;
}

/** Speed multiplier from spring-smoothed scroll velocity: ×(1+|v|/300) → ±5 at ±1500 (unclamped). */
export function speedMultiplier(v: number): number {
  return 1 + Math.abs(v) / 300;
}

/** skewX in degrees from velocity: +12 at −2500, −12 at +2500, unclamped. */
export function skewFor(v: number): number {
  const out = (-v / 2500) * 12;
  return out === 0 ? 0 : out; // normalize -0
}
