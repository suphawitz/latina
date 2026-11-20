"use client";

/** Prism radius so item faces touch: itemH/2 / tan(step/2). */
export function radiusFor(itemH: number, stepDeg: number): number {
  return itemH / 2 / Math.tan((stepDeg / 2) * (Math.PI / 180));
}

/** Item opacity by angular distance to the active face (cos^1.6, clamped 90°). */
export function opacityFor(
  angleDeg: number,
  activeAngleDeg: number,
  _stepDeg: number,
): number {
  const dist = Math.abs(angleDeg - activeAngleDeg);
  if (dist >= 90) return 0;
  return Math.pow(Math.cos((dist * Math.PI) / 180), 1.6);
}

/** Wheel blur from window scroll: min(|y|/3000, 0.8px). */
export function blurFor(scrollY: number): number {
  return Math.min(Math.abs(scrollY) / 3000, 0.8);
}
